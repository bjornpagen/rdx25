//! rdx25's solver: a convex QP in Clarabel's standard form in, the solver's status and primal vector out.
//!
//! minimize ½ zᵀPz + qᵀz subject to Az + s = b, s in the cones. P holds its upper triangle. The solver knows nothing
//! of lots, taxes or weights; `core/decide.ts` assembles the problem and reads the solution.
//!
//! It is built for `wasm32-wasip1` and speaks a plain C ABI: no binding generator. On `wasm32-unknown-unknown`,
//! Clarabel's clock (`web-time`) imports wasm-bindgen's glue under hashed names that only wasm-bindgen's own CLI can
//! satisfy; on WASI the clock is std's, and the module imports seven functions of `wasi_snapshot_preview1`, an ABI that
//! is frozen, which `packages/qp/src/solver.ts` supplies in a few lines the same way in Node and in a Worker. The module
//! is a reactor: the host calls `_initialize` once, then `qp_alloc` for each input, then `qp_solve`, and reads the
//! answer out of linear memory. One instance serves one solve and is then dropped, so nothing is ever freed and a trap
//! leaves nothing behind.

use clarabel::algebra::{CscMatrix, SparseFormatError};
use clarabel::solver::{
    DefaultSettings, DefaultSolver, IPSolver, NonnegativeConeT, SolverError, SolverStatus,
    SupportedConeT, ZeroConeT,
};
use std::alloc::{Layout, alloc_zeroed};
use thiserror::Error;

/// The alignment of every block `qp_alloc` hands out: an `f64`'s, which also serves `u32`.
const ALIGN: usize = 8;

/// A block of `bytes` bytes, aligned for `f64`, for the host to write one input array into. A zero-length array still
/// gets a block of its own, since a null pointer is no slice.
#[unsafe(no_mangle)]
pub extern "C" fn qp_alloc(bytes: usize) -> *mut u8 {
    let layout = Layout::from_size_align(bytes.max(ALIGN), ALIGN).expect("a block of linear memory");
    unsafe { alloc_zeroed(layout) }
}

/// A sparse matrix in compressed sparse column form, as the host laid it out: each array a pointer and a length.
#[repr(C)]
pub struct Csc {
    pub rows: u32,
    pub columns: u32,
    pub starts: *const u32,
    pub starts_len: u32,
    pub indices: *const u32,
    pub indices_len: u32,
    pub values: *const f64,
    pub values_len: u32,
}

/// The problem, block by block as Clarabel reads it: `cones` is a pair of words a cone, its kind (0 the zero cone, 1
/// the nonnegative cone) and its dimension.
#[repr(C)]
pub struct Problem {
    pub p: Csc,
    pub q: *const f64,
    pub q_len: u32,
    pub a: Csc,
    pub b: *const f64,
    pub b_len: u32,
    pub cones: *const u32,
    pub cones_len: u32,
}

/// What a solve answered, laid out for the host to read: the status, kebab-cased, or the reason the problem was
/// refused in its place with `refused` set to 1; the primal vector, the dual vector and the slacks; and the iterations.
#[repr(C)]
pub struct Answer {
    pub refused: u32,
    pub text: *const u8,
    pub text_len: u32,
    pub x: *const f64,
    pub x_len: u32,
    pub z: *const f64,
    pub z_len: u32,
    pub s: *const f64,
    pub s_len: u32,
    pub iterations: u32,
}

fn slice<'a, T>(data: *const T, len: u32) -> &'a [T] {
    unsafe { std::slice::from_raw_parts(data, len as usize) }
}

#[derive(Debug, Error)]
enum MatrixError {
    #[error("{indices} row indices beside {values} values")]
    LengthMismatch { indices: usize, values: usize },
    #[error("{0:?}")]
    Format(#[from] SparseFormatError),
}

#[derive(Debug, Error)]
enum SolveError {
    #[error(transparent)]
    InvalidP(MatrixError),
    #[error(transparent)]
    InvalidA(MatrixError),
    #[error("no cone {0:?}")]
    UnsupportedCone([u32; 2]),
    #[error("no cone {0:?}")]
    MalformedCone(Box<[u32]>),
    #[error("{0:?}")]
    SolverSetup(#[from] SolverError),
}

fn matrix(csc: &Csc) -> Result<CscMatrix<f64>, MatrixError> {
    let widen = |values: &[u32]| values.iter().map(|value| *value as usize).collect::<Vec<_>>();
    let indices = slice(csc.indices, csc.indices_len);
    let values = slice(csc.values, csc.values_len);
    if indices.len() != values.len() {
        return Err(MatrixError::LengthMismatch {
            indices: indices.len(),
            values: values.len(),
        });
    }
    let matrix = CscMatrix::new(
        csc.rows as usize,
        csc.columns as usize,
        widen(slice(csc.starts, csc.starts_len)),
        widen(indices),
        values.to_vec(),
    );
    matrix.check_format()?;
    Ok(matrix)
}

fn cone(pair: &[u32]) -> Result<SupportedConeT<f64>, SolveError> {
    match pair {
        [0, dimension] => Ok(ZeroConeT(*dimension as usize)),
        [1, dimension] => Ok(NonnegativeConeT(*dimension as usize)),
        [kind, dimension] => Err(SolveError::UnsupportedCone([*kind, *dimension])),
        other => Err(SolveError::MalformedCone(other.into())),
    }
}

fn status(status: SolverStatus) -> &'static str {
    match status {
        SolverStatus::Unsolved => "unsolved",
        SolverStatus::Solved => "solved",
        SolverStatus::PrimalInfeasible => "primal-infeasible",
        SolverStatus::DualInfeasible => "dual-infeasible",
        SolverStatus::AlmostSolved => "almost-solved",
        SolverStatus::AlmostPrimalInfeasible => "almost-primal-infeasible",
        SolverStatus::AlmostDualInfeasible => "almost-dual-infeasible",
        SolverStatus::MaxIterations => "max-iterations",
        SolverStatus::MaxTime => "max-time",
        SolverStatus::NumericalError => "numerical-error",
        SolverStatus::InsufficientProgress => "insufficient-progress",
        SolverStatus::CallbackTerminated => "callback-terminated",
    }
}

fn solved(problem: &Problem) -> Result<Answer, SolveError> {
    let p = matrix(&problem.p).map_err(SolveError::InvalidP)?;
    let a = matrix(&problem.a).map_err(SolveError::InvalidA)?;
    let cones = slice(problem.cones, problem.cones_len)
        .chunks(2)
        .map(cone)
        .collect::<Result<Vec<_>, _>>()?;
    let settings = DefaultSettings { verbose: false, ..DefaultSettings::default() };
    let mut solver = DefaultSolver::new(
        &p,
        slice(problem.q, problem.q_len),
        &a,
        slice(problem.b, problem.b_len),
        &cones,
        settings,
    )?;
    solver.solve();
    let text = status(solver.solution.status);
    let x = solver.solution.x.clone().leak();
    let z = solver.solution.z.clone().leak();
    let s = solver.solution.s.clone().leak();
    Ok(Answer {
        refused: 0,
        text: text.as_ptr(),
        text_len: text.len() as u32,
        x: x.as_ptr(),
        x_len: x.len() as u32,
        z: z.as_ptr(),
        z_len: z.len() as u32,
        s: s.as_ptr(),
        s_len: s.len() as u32,
        iterations: solver.solution.iterations,
    })
}

/// Solves the problem at `problem` with Clarabel's default settings, quietly, and returns where its answer lies. The
/// answer and its arrays live as long as the instance.
#[unsafe(no_mangle)]
pub extern "C" fn qp_solve(problem: *const Problem) -> *const Answer {
    let answer = solved(unsafe { &*problem }).unwrap_or_else(|reason| {
        let text = reason.to_string().leak();
        Answer {
            refused: 1,
            text: text.as_ptr(),
            text_len: text.len() as u32,
            x: std::ptr::null(),
            x_len: 0,
            z: std::ptr::null(),
            z_len: 0,
            s: std::ptr::null(),
            s_len: 0,
            iterations: 0,
        }
    });
    Box::leak(Box::new(answer))
}

#[cfg(test)]
mod tests;
