use super::*;
use std::error::Error as _;
use std::mem::{align_of, offset_of, size_of};

const B: &[f64] = &[1.0, 2.0];
const CONES: &[u32] = &[1, 2];

fn column(
    rows: u32,
    starts: &'static [u32; 2],
    indices: &'static [u32],
    values: &'static [f64],
) -> Csc {
    Csc {
        rows,
        columns: 1,
        starts: starts.as_ptr(),
        starts_len: starts.len() as u32,
        indices: indices.as_ptr(),
        indices_len: indices.len() as u32,
        values: values.as_ptr(),
        values_len: values.len() as u32,
    }
}

fn problem(b: &'static [f64], cones: &'static [u32]) -> Problem {
    const Q: &[f64] = &[-3.0];
    Problem {
        p: column(1, &[0, 1], &[0], &[1.0]),
        q: Q.as_ptr(),
        q_len: Q.len() as u32,
        a: column(2, &[0, 2], &[0, 1], &[1.0, -1.0]),
        b: b.as_ptr(),
        b_len: b.len() as u32,
        cones: cones.as_ptr(),
        cones_len: cones.len() as u32,
    }
}

#[track_caller]
fn answer<'a>(input: &'a Problem, refused: u32, text: &str) -> &'a Answer {
    let answer = unsafe { qp_solve(input).as_ref() }.expect("missing answer");
    assert_eq!(answer.refused, refused);
    assert_eq!(answer.text_len as usize, text.len());
    assert!(!answer.text.is_null());
    assert_eq!(slice(answer.text, answer.text_len), text.as_bytes());
    answer
}

#[track_caller]
fn refusal(input: &Problem, text: &str) -> SolveError {
    let error = solved(input).err().expect("expected a typed refusal");
    let answer = answer(input, 1, text);
    assert!(answer.x.is_null());
    assert!(answer.z.is_null());
    assert!(answer.s.is_null());
    assert_eq!((answer.x_len, answer.z_len, answer.s_len), (0, 0, 0));
    assert_eq!(answer.iterations, 0);
    error
}

#[test]
fn mismatched_lengths_retain_the_matrix_and_both_counts() {
    let mut input = problem(B, CONES);
    input.p.values_len = 0;
    assert!(matches!(
        refusal(&input, "1 row indices beside 0 values"),
        SolveError::InvalidP(MatrixError::LengthMismatch { indices: 1, values: 0 })
    ));

    let mut input = problem(B, CONES);
    input.a.indices_len = 1;
    assert!(matches!(
        refusal(&input, "1 row indices beside 2 values"),
        SolveError::InvalidA(MatrixError::LengthMismatch { indices: 1, values: 2 })
    ));
}

#[test]
fn invalid_rows_retain_the_matrix_and_clarabel_source() {
    let mut input = problem(B, CONES);
    input.p.rows = 0;
    let error = refusal(&input, "BadRowval");
    assert!(error.source().unwrap().is::<SparseFormatError>());
    assert!(matches!(
        error,
        SolveError::InvalidP(MatrixError::Format(SparseFormatError::BadRowval))
    ));

    let mut input = problem(B, CONES);
    input.a.rows = 1;
    let error = refusal(&input, "BadRowval");
    assert!(error.source().unwrap().is::<SparseFormatError>());
    assert!(matches!(
        error,
        SolveError::InvalidA(MatrixError::Format(SparseFormatError::BadRowval))
    ));
}

#[test]
fn unsupported_and_incomplete_cones_retain_only_the_offending_words() {
    assert!(matches!(
        refusal(&problem(B, &[0, 1, 7, 3]), "no cone [7, 3]"),
        SolveError::UnsupportedCone([7, 3])
    ));
    assert!(matches!(
        refusal(&problem(B, &[1, 2, 0]), "no cone [0]"),
        SolveError::MalformedCone(words) if words.as_ref() == [0]
    ));
}

#[test]
fn incompatible_dimensions_retain_the_solver_source_and_debug_text() {
    let error = refusal(
        &problem(&[1.0], CONES),
        r#"BadInputData("A and b incompatible dimensions")"#,
    );
    assert!(error.source().unwrap().is::<SolverError>());
    assert!(matches!(
        error,
        SolveError::SolverSetup(SolverError::BadInputData("A and b incompatible dimensions"))
    ));
}

#[test]
fn answer_layout_matches_the_host_field_order() {
    let offsets = [
        offset_of!(Answer, refused),
        offset_of!(Answer, text),
        offset_of!(Answer, text_len),
        offset_of!(Answer, x),
        offset_of!(Answer, x_len),
        offset_of!(Answer, z),
        offset_of!(Answer, z_len),
        offset_of!(Answer, s),
        offset_of!(Answer, s_len),
        offset_of!(Answer, iterations),
    ];
    #[cfg(target_pointer_width = "32")]
    {
        assert_eq!(offsets, [0, 4, 8, 12, 16, 20, 24, 28, 32, 36]);
        assert_eq!((size_of::<Answer>(), align_of::<Answer>()), (40, 4));
    }
    #[cfg(target_pointer_width = "64")]
    {
        assert_eq!(offsets, [0, 8, 16, 24, 32, 40, 48, 56, 64, 68]);
        assert_eq!((size_of::<Answer>(), align_of::<Answer>()), (72, 8));
    }
}

#[track_caller]
fn assert_vector(data: *const f64, len: u32, expected: &[f64]) {
    assert_eq!(len as usize, expected.len());
    assert!(!data.is_null());
    for (&value, &target) in slice(data, len).iter().zip(expected) {
        assert!((value - target).abs() < 1e-6, "expected {target}, got {value}");
    }
}

#[test]
fn solved_problem_returns_primal_dual_and_slack_vectors() {
    let input = problem(B, CONES);
    let result = answer(&input, 0, "solved");
    assert_vector(result.x, result.x_len, &[1.0]);
    assert_vector(result.z, result.z_len, &[2.0, 0.0]);
    assert_vector(result.s, result.s_len, &[0.0, 3.0]);
    assert!(result.iterations > 0);
}

#[test]
fn contradictory_bounds_return_a_primal_infeasible_status() {
    let input = problem(&[1.0, -2.0], CONES);
    let result = answer(&input, 0, "primal-infeasible");
    assert_eq!((result.x_len, result.z_len, result.s_len), (1, 2, 2));
}

#[test]
fn solver_statuses_keep_their_wire_names() {
    use SolverStatus::*;
    assert_eq!(status(Unsolved), "unsolved");
    assert_eq!(status(Solved), "solved");
    assert_eq!(status(PrimalInfeasible), "primal-infeasible");
    assert_eq!(status(DualInfeasible), "dual-infeasible");
    assert_eq!(status(AlmostSolved), "almost-solved");
    assert_eq!(status(AlmostPrimalInfeasible), "almost-primal-infeasible");
    assert_eq!(status(AlmostDualInfeasible), "almost-dual-infeasible");
    assert_eq!(status(MaxIterations), "max-iterations");
    assert_eq!(status(MaxTime), "max-time");
    assert_eq!(status(NumericalError), "numerical-error");
    assert_eq!(status(InsufficientProgress), "insufficient-progress");
    assert_eq!(status(CallbackTerminated), "callback-terminated");
}
