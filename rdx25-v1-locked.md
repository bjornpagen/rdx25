# rdx25 v1 — locked specification

status: **v1 locked (final, minimal)** · 2026-12-02 · this is the only spec. there is no v2 backlog.

---

## 1. introduction

### 1.1 what this is

rdx25 is a small program that manages the taxable part of a personal portfolio as a private stock index. the index is the 25 largest us-listed companies that invest heavily in research and development, each held in proportion to its total market value. once a trading day the program compares what the account holds with what the index says it should hold. it then decides, lot by lot, what to buy and sell so as to stay close to the index while paying as little tax as the law allows. it sends those decisions to a dedicated Robinhood account as market orders.

there is no forecasting, no stock picking and no ai in the decision path. every decision comes from a written rule and a small convex optimization: given the same inputs, the program always produces the same orders.

### 1.2 first principles

**an index is just a rule.** every index fund is a rule of the form "own this set of companies in these proportions." QQQ's rule is "the 100 largest non-financial Nasdaq companies, weighted by float-adjusted value." the S&P 500's is a committee-curated list of large us companies. owning the stocks directly instead of a fund lets you write your own rule. that matters only if the rule expresses something you actually believe, and if owning the stocks directly earns back the extra effort.

**why weight by market value.** a portfolio weighted by market capitalization is the only weighting that rebalances itself: when a stock rises, its weight in the index rises by exactly the same amount, so no trading is needed to keep up. every other scheme (equal weight, fundamental weight, diversity weight) needs constant selling of winners to stay on target, and selling creates taxes. rdx25 uses **total** market value (every share of every class) rather than the float-adjusted value most indexes use. float adjustment underweights companies whose founders or early investors still hold most of the shares, which in practice means the very largest new listings (SpaceX listed with about 4% of its shares trading). total value treats a company as the size it actually is.

**why screen for r&d.** the rule's belief is: _own the large companies that are reinvesting in invention, not the ones collecting rent on an existing position._ that has to be measured mechanically, from numbers the company itself files, not from opinion. the measure is research-and-development spending as a share of revenue in the company's latest filed fiscal year. the data splits cleanly into two groups. banks, payment networks, retailers, energy and telecom report essentially no r&d. the companies the rule is aiming for report 5% to 30%+. a 4% entry bar falls in the empty gap between them, so no large company sits near the line. the effect is a tilt toward technology and pharma. that is a deliberate choice of exposure, not a source of guaranteed outperformance.

**why 25.** across ten years of data, diversification among megacaps flattens out quickly. most company-specific risk is gone by about 15–20 effective names, and what remains is the shared risk of the whole group. 25 names leaves the companies near the cutoff with small weights, so names moving in and out of the index cost little, while keeping the number of share counts to maintain small.

**how taxes shape everything.** in a taxable account a gain is taxed only when it is _realized_, i.e. when shares are sold. each purchase creates a separate **tax lot** (shares, price paid, date). selling a lot for less than its cost creates a capital loss. losses cancel gains, then up to $3,000 a year of ordinary income, and the rest carries forward indefinitely. lots held more than a year are taxed at the long-term rate (18.8% here, including the 3.8% net investment income tax). shorter holdings are taxed as ordinary income (38.8%). the **wash-sale rule** disallows a loss if the same security is bought within 30 days before or after the sale, in any of your accounts. for an IRA purchase, the loss is lost permanently.

two consequences follow. first, **an index fund cannot hand its losses to you.** when QQQ's holdings fall, the losses stay inside the fund. holding the stocks directly lets you sell the losers, bank the loss, and hold similar companies during the 31-day waiting period. second, **every trade has a tax price**, and that price differs by lot: selling a recently bought lot at a gain is expensive, selling an old lot at a gain is cheaper, and selling a lot at a loss _pays_ you. a good trading rule has to see each lot individually.

**the central tradeoff.** the program wants two things that conflict: to hold exactly the index, and to pay no tax. rebalancing to the index perfectly means selling winners and paying tax. never selling means drifting away from the index (and never holding new members at their full weight). rdx25 handles this with one formula. each day it chooses buys and per-lot sells that minimize

$$
\underbrace{\gamma \, d^{\top}\Sigma\, d}_{\text{cost of drifting from the index}} \;+\; \underbrace{\frac{1}{V}\sum_\ell \tau_\ell\, x_\ell\, q_\ell\,(P-B_\ell)}_{\text{tax realized by the sells}} \;+\; \underbrace{\frac{\kappa}{V}\,(\text{dollars traded})}_{\text{trading cost}}
$$

where d is the gap between held and target weights and Σ is how the stocks move together, so drift in correlated names counts for less. lots at a loss enter the tax term with a negative sign, so harvesting falls out of the same formula. γ is the dial between "track the index" and "save tax." κ, the trading-cost term, charges every dollar traded what trading really costs, so the optimizer acts only when a trade gains more in tracking or tax than it costs. with the tax term, which makes selling a winner cost its tax, and the tracking term, under which a small gap costs almost nothing to keep, it replaces every calendar rule, minimum trade size and threshold a hand-written rebalancer would need. this is the formulation of Moehle, Kochenderfer, Boyd and Ang (2021, _tax-aware portfolio construction via convex optimization_), adapted to a cap-weighted index and to Robinhood's lot handling.

**execution.** decisions are made once a day at 15:30 ET, while markets are liquid. they are sent as market orders for the day: a purchase names its dollars and a sale names its lots, to the millionth of a share. an index pays the spread to stay on its index, and in these names at 15:30 that spread is about a basis point; a limit would only buy a chance of not trading. the program never rests orders overnight or chases unfilled ones.

**what to expect.** over 2016–2026, the program's pre-tax money-weighted return beat QQQ by about 1.4%/yr. that gap is mostly one decade's luck in which companies grew. the durable part is the tax mechanics, worth roughly +0.3–0.4%/yr after tax relative to holding QQQ. in a single year it can lag badly: in the trailing twelve months to 2026-12-01 it returned +4.6% (log) vs QQQ's +8.7%. the whole gap opened between december and june, from which companies were in the index rather than from trading.

### 1.3 one day, start to finish

at 15:30 ET the program:

1. reads the account (lots, cash, open orders) from Robinhood and checks it against its own ledger. any mismatch halts it.
2. recomputes the index: the r&d screen, ranks by total value, and the buffer and persistence rules.
3. marks what the law forbids today: no buying a company sold at a loss in the last 31 days, no selling any lot of a company bought in the last 30 days, and no selling a winning lot that is a month away from turning long-term.
4. solves the optimization. if it wants to both buy and sell a company, it keeps the larger side and solves once more.
5. turns the solution into orders that name the lots the solver sold, never a locked one. a company sold at a loss is sold out of every losing lot at once, and orders under Robinhood's $1 minimum are dropped.
6. sends sells, then buys with settled cash, as market orders, and logs everything needed to replay the day exactly.

### 1.4 scope

in scope: the taxable account only. retirement accounts stay in ETFs: there is no tax to manage there, and keeping them separate simplifies the wash-sale guard. out of scope: forecasts or discretionary views, leverage, shorting, options, OTC securities, funds of any kind (including closed-end funds), and any ai or probabilistic model in a decision.

---

## 2. context

| item             | value                                                                                                                                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| investor         | top-bracket US taxable filer, no state income tax (rates configurable per edition)                                                                                                                                                                                       |
| account          | dedicated Robinhood **Agentic** account (taxable cash account). orders can only be placed there; reads span all Robinhood accounts                                                                                                                                       |
| broker interface | official Robinhood Trading MCP `https://agent.robinhood.com/mcp/trading` (OAuth 2.0, dynamic client registration + PKCE)                                                                                                                                                 |
| deposits         | external transfers, invested at the next tick once settled cash ≥ $100                                                                                                                                                                                                   |
| runtime          | strict TypeScript on Node 26 (type stripping, no build step), Effect 4.1, pnpm workspace; one Rust crate (Clarabel) built to WebAssembly; PostgreSQL 19 through `grizzle`; two Cloudflare Workers on cron triggers reaching the ledger through a WebSocket database gate |
| repo             | `github.com/bjornpagen/rdx25`, with `vendor/toolchain`, `vendor/grizzle`, and `vendor/email` submodules                                                                                                                                                                  |

---

## 3. the index rule

### 3.1 universe

- us-listed common stock and us-listed ADRs whose issuer files a **10-K or 20-F** with the SEC.
- excluded: funds of any kind, SPACs before they merge, preferreds, warrants, OTC securities.
- **identity = SEC CIK.** one issuer is one member, traded through one primary ticker (e.g. GOOGL, BRK-B). never two classes of one issuer.

### 3.2 r&d screen

$$
\rho_i = \frac{\text{R\&D}_{i,\,\text{FY}}}{\text{Revenue}_{i,\,\text{FY}}}, \quad \text{FY} = \text{latest fiscal year filed}
\qquad \text{enter if } \rho_i \ge 4\%, \;\; \text{stay while } \rho_i \ge 3\%
$$

- **r&d:** the income-statement line labelled research and development. if there is none, the operating-expense line the issuer's own 10-K says contains r&d (e.g. Amazon "technology and infrastructure"). these are recorded as overrides in the configuration, each with the quoted 10-K sentence.
- **revenue:** the largest total-revenue line for the fiscal year. **point-in-time:** a fiscal year counts only after its filing date. **new listings:** S-1/F-1 financials until the first annual report.
- the 4% / 3% gap is the only smoothing. a single bad year can't push a member out unless it falls below 3%.

### 3.3 size, weights, membership

$$
C_i = P_i \sum_{k \in \text{classes}(i)} S_{i,k}
\qquad
w^*_i = \frac{C_i}{\sum_{j \in M} C_j}
$$

- share counts by class are taken as filed and corrected for splits. ADRs are converted by their deposit ratio.
- **members:** the top **25** eligible names. an incumbent stays while eligible and ranked ≤ **30**.
- membership is checked daily. a change takes effect after it has held for **5 consecutive trading days**.
- a name that falls out gets w* = 0, and the optimizer sells it out over time.

### 3.4 rule changes

the index rule and its overrides are the configuration's, kept in the ledger as numbered editions (§6.1). a change is a new edition, made with the owner's command, whose note is its written reason; one that changes the rule or its overrides takes effect **30 days** after it is made (its `from` day).

### 3.5 constituents at 2026-12-01 (reference)

AAPL 14.1 · NVDA 10.4 · GOOGL 10.3 · MSFT 9.8 · AMZN 7.8 · TSM 5.4 · SPCX 5.2 · META 4.6 · AVGO 4.5 · ANT 4.1 · TSLA 3.8 · LLY 3.6 · MU 2.3 · AMD 2.1 · JNJ 1.8 · ASML 1.4 · ABBV 1.4 · PLTR 1.2 · CSCO 1.1 · MRK 1.0 · INTC 0.9 · ORCL 0.9 · PANW 0.9 · NVS 0.8 · AZN 0.8 (%).

---

## 4. the daily decision

one convex problem per day. on top of it sit only constraints that come from the law or the broker. there are no calendar rules, candidate classes or hand-set thresholds.

### 4.1 locks (law and broker only)

| lock            | rule                                                                                                                                                                   | source                                                                               |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| wash, buy side  | b_i = 0 for 31 days after a loss sale of the issuer here, or within 30 days after any filled or open equity sale in another taxable account                            | IRS §1091                                                                            |
| wash, sell side | no lot of an issuer can be sold within 30 days after any filled or open equity buy or acquiring option order (long call, short put) in any active account of the login | IRS §1091, Rev. Rul. 2008-5                                                          |
| 365-day cliff   | a winning lot aged 335–365 days can't be sold (it is about to drop from 38.8% to 18.8%)                                                                                | tax rates                                                                            |
| ipo flipping    | if you took an IPO Access allocation, no lot of that issuer can be sold for 30 days after the IPO date                                                                 | Robinhood IPO Access policy (a sale within 30 days may block IPO Access for 60 days) |

### 4.2 tax price

each lot's τ is what a dollar of its gain costs to realize today, read off the year's own tax: `yearTax`, schedule D with the Capital Loss Carryover Worksheet, exact. the year is the whole return's: this account's realized gains and dividends, the gains of each character realized in the login's other taxable accounts, and the loss carried in of each character from last year's worksheet, the last two entered by hand as the owner's facts in the ledger's account schema.

$$
\tau_\ell = \frac{\Delta T}{\Delta g} \;-\; w\,\frac{\Delta K}{\Delta g} \;-\; \beta, \qquad w = (15\% + 3.8\%)\; e^{-\delta K / (g_f V + \$3{,}000)}
$$

- ΔT/Δg: the change in the year's tax per dollar of the lot's character, the year stepped one micro-dollar the way the sale moves it (up for a gain, down for a loss).
- ΔK/Δg: the change in the loss the year carries out, per dollar, stepped the same way. a carried dollar is worth w: the least it saves when a later long-term gain uses it, discounted at δ over the years the whole carry K takes to be used, at the account's gains g_f V a year and the $3,000 offset.
- β: what a dollar of basis is worth today. a sale moves the replacement's basis by its gain, and that much tax comes back (a loss) or is saved (a gain) when the replacement is sold.
- the price reads the year where it stands, so it depends on a lot only through its character and which way its gain moves the year: four numbers a day, the lot's tax its gain times its price.

| parameter | value             | evidence                                                                                                                             |
| --------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| β         | 0.07              | the old table's long-term loss credit, 0.12 against 18.8%: the tax a harvested loss gives back through the replacement's lower basis |
| δ         | 5%/yr             | the owner's discount on a dollar of tax saved a year later                                                                           |
| g_f       | 0.17% of V a year | measured: the replay's realized gains over 2017–2026, a share of the year's mean value                                               |
| cliff     | 335 days          | §4.1's cliff lock: a winning short-term lot this old waits for the long-term line                                                    |

**why.** the old table priced each lot by its own character alone (0.388 and 0.188 per dollar of gain, 0.28 and 0.12 per dollar of loss, 0.33 for a short-term loss near the line), as if every year had gains of both characters for every loss to offset. a year deep in carried loss realizes a gain at no tax this year and a loss for no refund: only the carry moves, worth far less than either rate. the table could not see that, nor a long-term loss offsetting short-term gains, the bracket's top, or the $3,000 offset. `yearTax` is already the law; reading its slope puts every region of schedule D in the price, with no case of its own, and the table's five numbers become three that say what they are. the cost order went with it: each lot priced by its own character and gain, the cheapest to sell is the one with the least tax per dollar, not the one with the highest cost, and since every sale names its lots (§5), the solver chooses them freely.

### 4.3 the optimization

choose x (fraction of each lot sold) and b (dollars bought per name):

$$
\min_{x,\,b}\;\; \gamma\, d^\top \Sigma\, d \;+\; \frac{1}{V}\sum_\ell \tau_\ell\, x_\ell\, q_\ell\,(P - B_\ell) \;+\; \frac{\kappa}{V}\Big(\sum_i b_i + \sum_\ell x_\ell q_\ell P\Big)
$$

$$
d_i = \frac{\sum_{\ell \in i}(1-x_\ell)\,q_\ell P_i + b_i}{V} - w^*_i
$$

the solver sees each purchase as u_i = b_i / V, a share of the account, and Σ u − e⁻ᵏ Σ v_j x_j ≤ spendable buying power / V: the same problem with every coefficient of order one, so the solver's tolerances mean the same thing for an account of any size. written in dollars, κ/V on an account of a few hundred thousand dollars falls below those tolerances and the solver stops seeing the trading cost.

subject to the locks in §4.1, plus:

- 0 ≤ x ≤ 1 and b ≥ 0
- Σ b − e⁻ᵏ Σ x_ℓ q_ℓ P ≤ unleveraged buying power minus any open IPO reserve (§5.1). the Agentic account runs on **limited margin** (`type: "limited_margin"`), so today's sale proceeds settle into unleveraged buying power immediately without borrowing. an inequality on purpose: cash left uninvested pulls every weight below target and raises the tracking term, so the optimizer invests it whenever that beats κ. it can never be forced into a pointless buy, or into an infeasible solve when every member is in a wash timeout

| parameter | value                                                                                                                         |
| --------- | ----------------------------------------------------------------------------------------------------------------------------- |
| γ         | 10                                                                                                                            |
| κ         | 2 bp per side                                                                                                                 |
| Σ         | Ledoit–Wolf on 252 days of daily log returns (missing days for new listings filled with the cross-sectional mean), annualized |

**why κ = 2 bp.** κ is what a trade really costs at Robinhood, and nothing more. for these names at 15:30 that is about 0.5 bp per side: no commission; the SEC fee, about 0.2 bp on sells only; a quoted spread of 0.3–1 bp in the mega-caps and up to 5 bp in one-cent names like INTC and CSCO, of which Robinhood's fills pay roughly a quarter to a half; and market impact under 1.5 bp even at $50,000. 2 bp covers the worst ordinary order. κ is not a deadband. over 2016–2026 the backtest cannot tell κ from 3 bp to 200 bp apart: after-tax return moves by about 0.4 points a year with no trend, and tracking error stays at 1.0–1.3%, while orders and harvests roughly halve from the low end to the high. a friction that buys nothing measurable is a cost charged for no reason, so the optimizer is charged what trading costs, and §8.2's slippage audit measures that cost on every fill. a loss is worth harvesting once its tax credit outweighs selling and later rebuying (at 0.28 per dollar of loss against 2 × 2 bp, about 0.14%); the drift the sale leaves behind is what the tracking term charges. an underweight name with a small loss is simply bought, which is the fix for the frozen-SpaceX case.

Ledoit–Wolf shrinks the sample covariance S toward a scaled identity, with the shrinkage weight estimated from the data. there are no hand-set constants, and the result is always positive-definite:

$$
\hat\Sigma = s\,\mu I + (1-s)\,S, \qquad \mu = \tfrac{1}{N}\operatorname{tr} S, \qquad s = \frac{\min(\beta,\delta)}{\delta}, \quad \delta = \|S-\mu I\|_F^2, \quad \beta = \frac{1}{T^2}\sum_t \|x_t x_t^\top - S\|_F^2
$$

solver: Clarabel (Rust) built to WebAssembly in `@rdx25/qp`, well under a second. `core/decide.ts` assembles the problem in Clarabel's standard form; the solver only solves it. `Solved` and `AlmostSolved` are traded (the budget and weight gates still check the result); any other status → no trades that day, plus an alert. there is no fallback solver.

### 4.4 from solution to orders

1. **same-day side lock:** if the solution both buys and sells a name, strip the wash-sale roundtrip and compare the net purchase (`bought − sold`) against `sold`: lock every lot of that name when the net purchase is at least as large as the sale, or set its b = 0 otherwise. solve once more. (any sale can fill at a loss once κ moves its price, and a buy beside it would wash the loss; comparing net purchase against `sold` prevents limited-margin self-funded wash roundtrips from suppressing harvests on deposit days while still buying underweight names with small losses.)
2. **named lots:** the solver decides how many dollars of each name to sell (none, when its sale is no more than a millionth of the account, the solver's noise); which lots they come from is then exact, since each lot's tax is linear in what it sells: its open lots cheapest tax per dollar first (τ times the lot's gain over its value; on a tie, in the order bought), each whole while the dollars last and the last in part, rounded half-even to the millionth. a locked lot is never named. a purchase's dollars are rounded down to the cent.
3. **whole-name harvest:** if any losing lot of a name is sold, sell every sellable losing lot of it, so it takes one 31-day timeout.
4. **the broker's minimum:** drop any order under **$1**, buy or sell, the least Robinhood trades in a fractional share (§5). a sale names its part-sold lot first and goes out in parts of at most 30 lots (place_equity_order's tax_lots), so every part after the first is whole lots, and it keeps its parts up to the first under $1. no floor of rdx25's own: κ already charges every trade what it costs.

**why the lots are named after the solve.** an interior-point solver answers the center of a tie: lots with the same tax per dollar each get the same small fraction, so a $500 trim named sixty lots by the micro-share, past the broker's 30 a part, a last part worth less than a cent, and slivers whose gain rounds to either side of zero. given each name's dollars, the cheapest lots first is the exact optimum of §4.3 (a fractional knapsack: tracking, κ and the cash row see only the name's total), so the solver keeps the choice it makes, how much of each name, and the lots are read off it.

---

## 5. execution

- **market orders only**, sent at 15:30 ET in the regular session, good for the day: a purchase names its dollars (`dollar_amount`, to the cent, rounded down), a sale names its shares and its lots (`quantity` and `tax_lots`, to the millionth of a share). no order carries a price; the 15:30 quote stays in the run's inputs, for §8.2's audit. a sale relieves exactly the lots the decision named (§4.4.2), so it realizes the gain or loss the decision weighed, moved only by the day's fill price. no limit, stop or extended-hours orders, no resting orders, no next-day carry-over.
- **spread gate:** names quoted wider than 0.5% are skipped for the day.
- **order (two-phase limited margin):** sells go out first and settle to completion; the bot then re-reads live `unleveraged_buying_power` from `get_portfolio`, folds any actual filled sells into the book (updating blackouts), scales unclaimed buys down via `purchasable` to actual post-sell buying power less any open IPO reserve, and sends buys. no order under $1, Robinhood's minimum for a fractional share. limited margin credits sale proceeds into unleveraged buying power immediately, avoiding T+1 cash drag and good-faith violations without using margin debt.
- **lot matching:** every sale names its lots in `tax_lots`: the lots the decision relieves, in its order (§4.4.2), each by the id of the broker lot it pairs with in the reconcile (§6.1), its shares to the millionth and never more than the broker lot holds, their shares summing to the order's. Robinhood takes at most 30 lots a sale, so a sale of more lots goes out in parts of 30 in the decision's order. the broker's default disposal never chooses.
- **review:** `review_equity_order` before every `place_equity_order`. any order check aborts that order.
- **approval:** where the account asks the owner to approve an agent's order in the app, a placement waits on that approval. the tick reads its approvals before its orders through the settle window, so one granted between the reads is seen as the order it became, and declines any still waiting at the window's end, as it cancels an order still open.
- **idempotency:** the tag `rdx25-<date>-<cik>-buy`, or `rdx25-<date>-<cik>-sell-<n>` for the nth part of a sale, is sent as `ref_id`, so a retried call never places twice. the bot knows its own orders by who initiated them (an agent) and the trading day, and sends no ticker and side twice in a day, whichever run sent the first. an approval declined or expired never
  traded, and the approvals listing shows only those still waiting, so a later run of the day may propose its ticker
  and side again: no trade goes out twice.
- IPO Access lots are ordinary lots (shares, IPO price, IPO date) and count toward the target from the day they land.

### 5.1 IPO Access

requests are made by hand in the Robinhood app. the bot only advises, sets cash aside and locks the shares afterwards.

**suggested request.** for an upcoming listing that would pass the r&d screen on its S-1/F-1 and rank in the top 25 by total value at the IPO price, the next digest email lists the weight it would have today and the matching dollar amount:

$$
w_{\text{new}} = \frac{P_{\text{ipo}} \sum_k S_k}{P_{\text{ipo}} \sum_k S_k + \sum_{j \in M'} C_j}
\qquad\qquad
\text{request} = w_{\text{new}} \cdot V
$$

M′ is the current members minus whichever one the new listing would push out of the top 25. a listing that wouldn't qualify gets no suggestion: its target is zero.

1. **default:** request = target. if a deal is known to be oversubscribed, request target ÷ expected fill rate, capped at an amount you'd be fine holding unsold for a year (anything above target can't be sold for 30 days, and is a 38.8% short-term gain if sold within the year).
2. **cash reserve:** the owner's IPO request in the ledger holds `{ticker, cik, dollars, ipo day, the day made}`. from the day it is made until the allocation settles, that much settled cash is excluded from Σ b. it fills from deposits and sale proceeds. the bot never sells to raise it. the unused part is released on allocation.
3. **after allocation:** the 30-day flipping lock (§4.1) applies to every lot of the issuer. the bot's own buys of the name start once it becomes a member (5-day persistence) and the optimizer finds it underweight.

---

## 6. tax engine

### 6.1 ledger

an append-only event log (fills, adopted lots, deposits, dividends, splits, statement washes). lots, realized gains and tax state are pure folds over the log, in `core/tax.ts`. a lot is its purchase: it keeps the shares it was bought with, and a loss sale in the 30 days after the purchase washes into those shares whether they are still held or sold since (IRS §1091), so a lot whose shares are all sold stays in the fold until that window closes. the part of a washed loss on shares still held moves into their basis; the part on shares sold since lands on that sale's result. the ledger is reconciled against `get_equity_tax_lots` / `get_equity_positions` before and after every tick, lot by lot: each ledger lot pairs with a broker lot opened on the day it was bought that holds exactly its shares and the same whole cost within a cent (Robinhood books a dollar-based fractional buy's `tax_cost_basis` in whole cents while truncating shares to the millionth), and the pairing is a maximum matching, so tied lots pair whatever order either side lists them in. the ledger records every amount as the exact decimal the broker reports: shares to the millionth, a fill's cost as the sum of its executions, fees to the cent. a lot that pairs with nothing halts the bot.

storage: PostgreSQL 19 through `grizzle` (`@bjornpagen/grizzle`), in `packages/ledger`, in four levels, each its own PostgreSQL schema and each reading only those before it. every state the bot keeps is here; nothing it keeps is a file.

- **config:** the configuration as numbered editions, each made on a day and in force from a day, with the owner's note: the live flag, the decision's and the index rule's numbers, the operating limits, the alert limits, the sender and recipients, each year's tax law, the candidates, the identity overrides (§6.3), r&d overrides, hand intensities and share counts, depositary ratios, and upcoming listings. a run reads the edition in force on its day: the latest whose `from` is on or before it. an edition is never changed; a change is the next edition.
- **sec:** each SEC refresh: the day it read and, for every candidate, the facts it filed (taxonomy, concept, unit, accession, period, value, form, filed day). the universe is derived from the latest refresh on or before a day, in `core`.
- **account:** the owner's facts, each as of a day (last year's tax, tax withholding, the losses carried in and the gains realized outside the account by character, qualified dividends, the Roth balance, IPO requests), and the event log in ticks: purchases' lots, sales naming their lots, adopted lots and splits. cash, deposits and dividends are the broker's, read each tick, never logged.
- **desk:** each run (its instant, its day, and how it ended: done, closed, or crashed at a stage); each decided day, once (the edition and refresh it was decided under, the account's value, the solve's and the verdict's kind, the membership it leaves with each issuer's standing, the targets, the gates that held it by their lines, the purchases, the sales in the parts they go out as with the lots each names, and the broker lot each named lot pairs with); each part's claim, first run first; what the broker answered for each part (an order, an approval, or a refusal); the emails sent; and the OAuth grants.
- **decided days:** the next trading day carries the last decided day's membership, and the §8 membership gate counts changes over the last five. a day is decided once: a later run of the day resumes the stored decision, never decides again.
- **append-only:** grizzle tables are immutable (no UPDATE), and the bot's code never deletes (§12).
- **logins:** the bot's (the tick, the digest), the owner's (the configuration's editions and the facts) and the refresh's (SEC facts), each holding only its own roles and workload queries.
- **writes:** each write is one workload call, at the isolation and with the key locks `grizzle generate` proves for it. its outcome is typed (accepted, unchanged, or refused naming the laws it breaks); a refusal halts the tick with an alert. nothing retries.
- migrations are `grizzle generate` drafts, reviewed and committed; `grizzle migrate` refuses a database that drifted.

### 6.2 parameters (the configuration's law of each year, reviewed every January)

|                                       | 2026                                       |
| ------------------------------------- | ------------------------------------------ |
| ordinary marginal rate                | 35%                                        |
| NIIT                                  | 3.8%                                       |
| short-term gains                      | 38.8%                                      |
| long-term gains / qualified dividends | 18.8% (23.8% above $545,500 taxable)       |
| net capital loss vs ordinary income   | $3,000/yr at 35%; the rest carries forward |
| state                                 | 0%                                         |

### 6.3 wash-sale identity

- key = **CIK**. all share classes, the ADR and the ordinary shares, and options on the issuer map to one key.
- overrides in the configuration: ADR ↔ ordinary pairs, ticker changes, merger successors, spinoffs (new key).
- the overrides apply wherever an issuer is read, never in the ledger: each fact stays under the CIK it was recorded with, and the fold, the universe and the ticker map read a CIK declared the same as another as that one, so a predecessor's lots are its successor's holding, its old ticker reads as the successor, and it is no candidate of its own.
- different companies are never identical. an ETF is never identical to a single stock. no probabilistic model is involved.
- **acquisitions and sales scanned across every active Robinhood account of the login** (skipping permanently deactivated accounts), read through the broker:
  - `get_equity_orders` (recent 31 days **and** `state_group: "open"`, catching GTC limit orders placed months ago) and `get_option_orders` (recent 31 days **and** `state_group: "open"`, catching opening long calls and short puts on equity underlyings). any filled or open equity buy or acquiring option order in any account (taxable or IRA) hard-blocks selling that CIK for 30 days.
  - any filled or open equity sale in another **taxable** account (excluding `ira_*` / `isa_*` retirement accounts) hard-blocks buying that CIK for 30 days, preventing `rdx25` from washing a loss realized in another taxable account.
  - external retirement accounts holding only broad ETFs are not read, as an ETF is never substantially identical to a single stock.

### 6.4 dividend reinvestment (DRIP) kill switch

dividend reinvestment must be **off** in every Robinhood account of the login, taxable and IRA alike. an automatic $10 reinvestment can silently wash a harvest, and in an IRA it destroys the loss.

- the runbook requires turning DRIP off before go-live.
- each tick runs a preflight check (`foreign-buy` gate) that halts on: (1) any non-agent buy fill in the Agentic account of a held CIK; (2) any DRIP fill (`placed_agent: "drip"`) in any active account of a held CIK; or (3) any non-agent acquisition fill (equity or acquiring option) in another active account of a CIK currently in an `rdx25` 31-day loss-sale blackout. ordinary manual buys in other accounts outside an active blackout simply wash-lock that single CIK for 30 days without freezing the rest of the portfolio.
- dividends land as cash and are invested by the optimizer.

### 6.5 annual

- monthly digest: YTD tax line and safe-harbor check (§8.2). december: no forced trades.
- january: update tax parameters, reconcile against the 1099-B, export lots.

---

## 7. code architecture

a pnpm workspace under its conventions (`AGENTS.md`): representation over control flow, parse once at the boundary, hard cutovers, zero config, code as the documentation, every lint and Effect diagnostic as an owner decision, and the toolchain's gate (`pnpm check`) on every push. every package exports raw TypeScript run by Node 26's type stripping, except two with a build step: the solver addon and the email templates.

```
rdx25/
  packages/
    core/           # @rdx25/core, pure: plain data in, plain data out, no service, IO, clock or randomness
      src/model.ts      # Issuer, Day, Lot, Book, Orders: branded keys and epoch days, parsed once at the boundary
      src/policy.ts     # the strategy's numbers as one Schema (index rule, decision and its tax price, tax law)
      src/rules.ts      # 1-year r&d screen, ranking over the top 80, buffer 30, 5-day persistence -> members, w*
      src/covariance.ts # Ledoit–Wolf on 252 days of daily log returns, missing days -> cross-sectional mean
      src/linear.ts     # dense matrices and the Cholesky factor the tracking term needs
      src/decide.ts     # locks -> Clarabel standard form (P, q, A, b, cones); solution -> side lock, sweep,
                        #   named lots, the $1 minimum -> orders; the purchases placed after the sales
      src/tax.ts        # lot fold, wash-sale matching both ways, schedule D, $3,000 offset, carryover by
                        #   character, year-end settlement, liquidation, each lot's tax price
      src/execution.ts  # slippage per order and rolling (log bps)
      test/             # properties; scenarios.fixtures.ts draws decision days for core's and backtest's suites
    qp/             # @rdx25/qp: the clarabel crate built to WebAssembly; solve(problem) -> { status, x }
      crate/          # Cargo.toml, src/lib.rs (a C ABI for wasm32-wasip1: CSC in, Clarabel's defaults, status +
                      #   primal out)
      src/solver.ts   # the Solver service: imports qp.wasm (built by `pnpm build:qp`: cargo, release) as a module
                      #   source, the same line in Node and in a Worker, supplies its seven WASI calls, solves each
                      #   problem on an instance of its own and decodes every answer through a Schema
    ledger/         # @rdx25/ledger: grizzle (1.0.0-beta.1) schema `Ledger`, the bot's login, migrations/
      src/schema.ts   # Tick, Event and its detail relations under `alternatives`, the decided days' standings, domains and keys
      src/logins.ts   # the keeper role (reads and inserts), the reader role and its history and memberships workloads, and the bot's login
      src/ledger.ts   # the bot's DbLayer, over a cluster's socket or the gate's door, append (one ChangeSet a write),
                      #   history and memberships; eventOf for the fold
      src/gate.ts     # WebSocket database gate as grizzle's transport: a Worker's fetch upgrade carrying the
                      #   gate secret, which the gate maps to the Worker's one login
      src/clusters.ts # the toolchain-pg clusters: development on 5434 (kept), test on 5446 (throwaway)
      grizzle.config.ts, scripts/with-cluster.sh
                      # `pnpm generate | migrations | migrate | drift` run grizzle against the remote cluster through
                      #   the socket RDX25_LEDGER_SOCKET forwards, else the local cluster pg.config.ts states
    adapters/       # @rdx25/adapters (Effect)
      oauth.ts        # MCP OAuth for @modelcontextprotocol/sdk: DCR once, PKCE S256, refresh, the server's default scope
      robinhood.ts    # Robinhood Trading MCP: reads, review then place with named lots, approvals, cancel/decline
      sec.ts          # companyfacts / submissions -> fundamentals snapshots (raw json cached)
    emails/         # @rdx25/emails: React Email templates in .tsx (Tick, Digest, Alert); `build` compiles them
                    #   to dist/ (esbuild, jsx automatic), which the bot imports and renders in-process
      src/payloads.ts, send.ts, views.ts
                      # the payloads as Schemas, what is sent when (quiet days send nothing, the 5 bp alert,
                      #   the safe harbor) and each email's view, plain .ts; the .tsx only lays out a view
    bot/            # @rdx25/bot (Effect): the daily program
      src/tick.ts     # 15:30: the edition in force -> sync -> reconcile -> preflight -> core -> qp -> core -> gates
                      #   -> the decided day into the desk -> place -> fills into the log -> email
      src/digest.ts   # monthly on the month's first run, weekly on fridays, otherwise nothing
      src/auth.ts     # one-time interactive consent: `node packages/bot/src/auth.ts` (Robinhood)
      src/adopt.ts    # seeds an empty ledger from the broker's tax lots and settled cash; refuses one that is not empty
      src/record-split.ts # `pnpm --filter @rdx25/bot split <ticker> <day> <new> <old>`: records a split no tool reports,
                      #   only when it turns the ledger's lots of the issuer from apart into the broker's
      src/worker-tick.ts # the rdx25-tick Worker: crons at 19:30 and 20:30 UTC on weekdays, of which the one at
                      #   15:30 in New York runs job.ts: the tick, then the digest, and an alert for either's failure
      src/worker-refresh.ts # the rdx25-refresh Worker: 11:00 UTC on weekdays, the SEC refresh and its review email
      src/mail.ts     # the Mailer: Gmail API (adapters/gmail.ts: the identity token, Google's workload
                      #   identity federation, and the mail service account's domain-wide delegation)
      src/alert.ts    # the alert email: OAuth expiry, a crashed tick or digest
      src/report-shadow.ts # `pnpm --filter @rdx25/bot shadow`: the shadow weeks from the desk's runs, read only: days decided,
                      #   every held, crashed, unfinished or missed weekday, and the clean streak since the last
      src/refresh.ts  # rebuilds the issuer universe snapshot from the SEC for the candidates the owner lists
      src/env.ts      # Config bindings: required Worker URLs, gate secret, Google WIF, and local socket defaults
      src/gates.ts    # the §8 gates, pure; settings.ts the configuration's edition in force on the day, read once
      src/owner.ts    # `pnpm --filter @rdx25/bot owner`: the owner's editions of the configuration and their facts
    backtest/       # @rdx25/backtest: replays the market history through core + qp + a simulated broker
      history/inputs/ # frozen inputs: prices, caps, dividends, the r&d table, QQQ, the calendar, the account's flows
      src/replay.ts   # the run loop: deposits, dividends, decide, sells then purchases, year-end tax
      src/metrics.ts  # the §11 rates: money-weighted IRR, tracking error vs the rule index, trailing year, drawdown
      test/           # the decision's properties against the real solver: budget, blackouts, side lock, KKT,
                      #   optimality on tiny problems, relabelling and the extremes
    sim/            # @rdx25/sim: the bot's real day (bot/day.ts) against a simulated Robinhood and an in-memory ledger
      src/broker.ts   # the simulated broker: the 13 tools the bot calls in their published shapes, fill and approval models, faults (failed,
                      #   garbled or lost answers), and the violations it judges on its own books
      src/simulate.ts # days of the history run through the tick, crashed ticks run again
      src/report.ts   # `pnpm --filter @rdx25/sim report`: the replay and the live path over the whole history;
                      #   exits non-zero on any violation, crash, held day or halted solve
      test/           # the broker is never wronged and the ledger comes to hold what the broker holds, whatever
                      #   the broker does
    json/           # @rdx25/json: the streaming JSON reader and total serializer
  vendor/toolchain/ # git submodule: devtools (lint preset, gate, typecheck) and the testing library
  EMERGENCY.md      # one page: halt, what exists, restore
```

- **one source for the math.** every rule and every number lives in `core`, which the live tick and the backtest both call. the solver knows nothing about lots, taxes or weights: it takes a sparse QP in Clarabel's standard form and returns a status and a primal vector, so no logic exists twice and the crate stays small enough to read in one sitting.
- **pure core, enforced.** `core` uses Effect's pure data modules only and takes no service: no function returns an Effect that needs one. Effect's diagnostics already refuse `Date`, `Math.random`, timers, `console`, `process.env`, `fetch` and Node built-ins in every package, so "no IO, clock or randomness" is a compile error, and its properties run on the toolchain's testing library like every other package's.
- **zones** (fallow architecture): `core` imports nothing but `json`; `qp` nothing; each package's suites (`test/`, `test.config.ts`) are a zone of their own that may also read core's scenario fixtures; `ledger`, `adapters` and `emails` import `core`'s types; `bot` imports everything; `backtest` imports `core`, `qp` and its history, never `bot`, `ledger` or `adapters`; `sim` imports every package.
- **templates are `.tsx`, with a build step.** Node's type stripping does not compile JSX, so `packages/emails` has a turbo `build` task (esbuild, `jsx: automatic`) that writes `dist/`; the bot imports the built modules, and the Workers' bundle is made after the build. the typecheck reads the `.tsx` sources directly (`jsx: react-jsx`). this and the addon are the only build steps; everything else stays raw TypeScript.
- every tick records itself in the ledger's desk (§6.1): the run and the stage it reached, the day's decision once (a later run that day resumes it rather than deciding again), each order part it claimed, each answer the broker gave, and each email with whether it was sent. no file is the bot's state and no html is ever written to disk; reports exist only as emails. what can be fetched again (SEC's companyfacts by day, the local telemetry lines, the backup's staging) is a cache under `$XDG_CACHE_HOME/rdx25`, else `~/.cache/rdx25`, and deleting it loses nothing.
- **what the tools leave out.** no published Robinhood tool reports dividends or deposits, so settled cash is read from the broker's portfolio rather than from the ledger's fold, and the reconcile compares the ledger's lots against `get_equity_tax_lots` exactly (§6.1). no tool reports a split either: the reconcile holds the day the broker's lots split, and the owner records it with `record-split.ts`, which appends the split only when the fold with it reconciles lot by lot. no tool reports realized gains and losses, so buy blackouts come from the fold alone, and `adopt.ts` refuses an account with a sale filled in the last 31 days, since an adopted ledger carries no earlier sales. the live issuer universe (CIK, ticker, shares of every class, r&d filings) is a snapshot `refresh.ts` builds from the SEC, at most SEC's published 10 requests a second. SEC's companyfacts leaves out every fact with a dimension, so a multi-class issuer's cover page reads empty or years old: an issuer's shares are the most recent of the configuration's hand count, its cover page's count and its weighted-average basic count (in that order on a tie, so the owner corrects a filer's slip by stating the same day), divided by the ordinary shares one depositary receipt stands for (the configuration's depositary ratio), and the refresh names for review every issuer whose cover page and weighted average disagree past 20% and every candidate it leaves out; checked against the history's caps on 2026-12-01, 216 of 220 candidates fall within 5%. an issuer's own extension concepts are not in companyfacts either, so an r&d line under one (amazon's technology and infrastructure) is classified by hand. a tick whose snapshot is older than the longest quarter (92 days, past every 10-Q and 10-K deadline) adds an alert line; the ±20% cap cross-check runs where a reported cap exists. the digest compares against QQQ's price return, and ordinary dividends and interest read 0 until a tool reports them. a dry run that decides orders adds an alert line, so the owner gets the tick email through the dry-run weeks.
- gate secrets, OAuth grants and account data are never committed; Worker secrets live in Cloudflare secret bindings, grants are sealed in the ledger with AES-256-GCM under `RDX25_GRANT_KEY`, and no ledger login has a password.
- **tests** run on `@bjornpagen/testing` (the toolchain's choice-stream library), under its policy: a property states the bug it catches as a killed mutant of product source, and a property that never caught a bug is deleted.
  - properties on `core`: weights are cap shares, persistence takes five days, a wash moves the loss into the replacement's basis, a purchase sold since still replaces a loss sale and no dollar of a washed loss is lost or counted twice, the $3,000 offset, no order under the $1 minimum and no sale past a locked lot whatever the solver answers, Ledoit–Wolf positive-definite whenever it estimates a shrinkage (with two days, or returns whose outer products all equal the sample covariance, the estimate is zero and the sample covariance comes back singular; the decision's 1e-10 on the diagonal covers it), a purchase in the last 30 days, the book's or another account's, locks every lot of its issuer, and the problem the solver sees is the same in any currency unit
  - properties on the decision with the real solver (`backtest/test`): the budget holds, no issuer in a blackout is bought, and no issuer is both harvested and bought once the purchases are placed after the sales. the decision alone may pair them: a purchase of no more than 1e-6 of V is noise to the side lock, yet clears the $1 minimum once V passes $1M, and a harvest can go out beside it. the prototype's run loop dropped the purchase after the sale set the blackout, and `core/decide.ts purchasable` does the same for the backtest and the tick
  - `ledger` against the test cluster: each worker migrates a ledger of its own under its own role prefix and clones it for every case, so no case sees another's rows. ticks read back as the log, every event once and every amount exact; a day's decision, its parts' claims and answers, the runs, the editions and the owner's facts read back as written, the latest by a day in force on it; and a write that breaks a rule is refused whole, naming it. The schema and its migrations are generated SQL, which a mutant of TypeScript cannot reach, so the kills are in the TypeScript that writes and reads the rows
  - adapters against recorded MCP transcripts. The TypeScript MCP SDK's `auth()` asks for the WWW-Authenticate scope, else the resource's whole `scopes_supported`, so `oauth.ts` never calls `auth()` or hands a transport an auth provider; it drives the SDK's single steps (discovery, registration, authorization, exchange, refresh) and names no scope, which leaves the grant to the server's default.
  - emails render; quiet days send nothing; no html is written anywhere. Node and the toolchain's runner load no `.tsx`, so the templates only lay out a view and every decision lives in plain `.ts` the properties read; rendering goes through the built `dist/`, so the emails' `test` task builds first
  - the simulation (`sim/test`): over drawn stretches of the history, each under a drawn configuration and owner's facts (today's numbers the simplest, so the properties hold for any sensible edition, never only the one in force), with every fill and approval model and fault the simulated broker has, every request and answer held to Robinhood's published schemas, crashed ticks run again, closed markets and an IRA buying a held name, the broker sees no order the bot must never place (an order that is not a day market order, an order under the $1 minimum, a sale without its lots, naming lots it may not sell or more than 30, unsettled cash, a wash the ledger did not record, a second order of a ticker and side in a day, an order resting or an approval waiting past the day), no order goes out on a day that did not trade, and the ledger comes to hold what the broker holds
  - the report (§11): the replay and the live path over the whole history, clean, before any change to `core`, `qp` or `bot` ships

---

## 8. safety and operations

- **dry-run by default.** live mode needs an edition of the configuration with `live` on, which only the owner writes. trade approvals stay on for the first 3 live months.
- **kill switch:** removing the `rdx25-tick` Worker's cron triggers halts every run, and so does deleting its line from cloudflare-gate's apps file; an edition with `live` off from today halts every order. `EMERGENCY.md` covers both and halting without the server.
- **gates** (any failure → no orders + immediate email):
  - ledger reconciles
  - Agentic account is on limited margin (`account-not-limited-margin` fails closed if `type !== "limited_margin"`)
  - DRIP and cross-account wash preflight passes
  - share-count cross-check: cap vs naive price × shares within ±20%
  - membership changes ≤ 5 names/week (otherwise manual review)
  - weights are valid
  - solver status is `Solved` or `AlmostSolved`
  - total sold ≤ 30% of V (unless membership changed) and any single trim ≤ 10% of V. a harvest sells a whole
    name, which its index weight already bounds, so it counts toward the total but not the single cap: a name weighing
    over 10% would otherwise be held from its harvest every day its loss lasted. purchases are not counted: they
    spend only unleveraged buying power (including same-day limited-margin sale proceeds), which the decision and the
    broker bound, and counting them held the funding day and every day after it in the simulation, whose cash was then
    never invested
  - quotes fresher than 60 s
  - spread < 0.5%

### 8.1 email (the only reporting)

React Email templates (`packages/emails`) rendered in-process to email-safe html plus a plain-text part, sent through the Gmail API by a dedicated mail service account holding `gmail.send` alone via Workspace domain-wide delegation. a Worker has no Google key: it trades its signed identity token at Google's workload identity federation.

| email          | when                                                                  | contents                                                                                           |
| -------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| tick           | days with a fill, a failed gate, or an alert. quiet days send nothing | orders: 15:30 mid, fill, amount, realized gain/loss, slippage; day totals; gate failures; alerts   |
| weekly digest  | fridays after the tick                                                | account value and log returns vs QQQ; target vs held weights; net worth; rolling execution quality |
| monthly digest | first trading day of the month                                        | the weekly contents plus the YTD tax line (§8.2)                                                   |
| alert          | immediately                                                           | OAuth expiry, tick crash, digest crash                                                             |

### 8.2 execution audit and tax line

**slippage**, per order, in log form, positive = cost:

$$
s = \pm 10^4 \ln\frac{P_{\text{fill}}}{P_{\text{mid}}^{15:30}} \qquad (+\text{ for buys},\; -\text{ for sells})
$$

the digest shows the dollar-weighted average over the last 20 trading days with fills, and the worst order. above **5 bp** → alert.

**tax line (monthly):** YTD realized short- and long-term gains (schedule D netting, $3,000 offset at 35%), qualified and ordinary dividends, and cash-sweep interest, at the rates of the configuration in force. one sentence: what rdx25 adds to (or saves from) this year's tax, and whether tax withholding (`withheld_ytd`, entered by hand, treated as paid evenly through the year) is on pace for the safe harbor of 110% of last year's tax. if short, the email says so and names the jan 15 estimate deadline.

### 8.3 cash

- money movement stays outside rdx25: recurring bank transfers fund the taxable brokerage account, and rdx25 reads no bank account; cash arrives as a deposit the tick already sees.
- net worth in the digests is rdx25 plus any configured static retirement account balances (e.g. a Roth IRA).

### 8.4 backups

rdx25 runs no backup job of its own: ledger durability is owned by the PostgreSQL cluster operator. the broker holds the account whatever happens to the ledger, and `adopt.ts` seeds an empty one from the broker's tax lots (`EMERGENCY.md`).

---

## 9. MCP integration: verify before going live

tools: `get_accounts`, `get_portfolio`, `get_equity_positions`, `get_equity_tax_lots`, `get_equity_quotes`, `get_equity_historicals`, `get_equity_orders`, `get_option_orders`, `get_trade_approvals`, `review_equity_order`, `place_equity_order`, `cancel_equity_order`, `decline_trade_approval`. their published input and output schemas live in `adapters/src/robinhood-tools.json`, and every answer the adapter reads is checked against them.

blocking checks:

1. a one-share sale naming one lot relieves exactly that lot: read `get_equity_tax_lots` before and after.
2. whether the Agentic account asks the owner to approve an agent's orders in the app, and when a lot bought today turns selectable (`is_selectable`).
3. a place repeating a `ref_id` answers the order it already made, and places nothing.
4. OAuth refresh holds unattended for 7 days.
5. settlement and buying-power behaviour after sells.
6. DRIP setting is off in every account (and the preflight detects reinvestment fills).
7. whether payroll can deposit straight into the Agentic account, or needs a recurring transfer.
8. whether IPO Access is available in the Agentic account. if not, allocations land in the main account, count toward targets, and are never sold by the bot.
9. **TypeScript MCP SDK:** with `@modelcontextprotocol/sdk` pinned, record the consent URL it builds for Robinhood: it names no scope, and the consent screen shows what the server's default grants.
10. **the Workers' reach:** a hand-triggered `rdx25-tick` reaches the ledger through cloudflare-gate, Robinhood (reads only) and Gmail, and a cron-triggered run passes the zone's firewall rule for Worker traffic.
11. **one solver everywhere:** `pnpm build:qp` builds `qp.wasm` once (rustup stable with its `wasm32-wasip1` target, crates from cargo's registry), and the same module solves in Node and in a Worker: the backtest's properties pass against it in Node, and a Worker bundle of it answers the same solution under workerd.

---

## 10. cutover

1. **initial transition:** sell any legacy taxable ETFs at a loss if harvesting for the year; the same day, buy the 25 members at target weights in the taxable account (individual stocks are not substantially identical to a broad ETF).
2. **no buys of harvested ETFs in any account** within ±30 days of the sale, including IRA/401k contributions. turn DRIP off everywhere before go-live.
3. retirement accounts stay in ETFs and are declared in the configuration.
4. taxable positions elsewhere: move them in-kind if possible; otherwise don't sell winners just to consolidate.
5. dry-run for 1–2 weeks on the real account → live with approvals → approvals off after about 3 clean months. a clean month is what `pnpm --filter @rdx25/bot shadow` reports: about 21 days decided since the last held, crashed, unfinished or missed weekday. every tick reconciles the ledger against the broker lot by lot, so a day the two differ is held and counts.

---

## 11. results and acceptance

backtest 2016-11-30 → 2026-12-01 through the v1 decision logic as the python prototype ran it, which the TypeScript build reproduced (§14.3) before the changes to §4.1, §4.3 and §5 that `pnpm --filter @rdx25/sim report` measures: $10k initial + $1k/month, top-bracket taxable filer (0% state tax). fills are market orders at the close moved against the order by κ (2 bp). taxes are 2026 law applied to every year, settled each Dec 31 into a side account compounding at QQQ's total return. tracking error is measured against each version's own rule index (1-year screen for v1, 3-year for the drafts).

|                                             | **v1 (locked)**  | dec 2 draft  | first draft        | QQQ      |
| ------------------------------------------- | ---------------- | ------------ | ------------------ | -------- |
| pre-tax value                               | **$416,633**     | $413,724     | $409,104           | $379,280 |
| after tax, sell everything at the end       | **$363,127**     | $361,415     | $358,348           | $327,286 |
| after tax, never sell                       | **$424,674**     | $422,319     | $418,489           | $376,338 |
| money-weighted %/yr, pre-tax                | **18.56**        | 18.46        | 18.30              | 17.21    |
| money-weighted %/yr, after tax (sell all)   | **16.58**        | 16.51        | 16.39              | 15.06    |
| money-weighted %/yr, after tax (never sell) | **18.83**        | 18.75        | 18.62              | 17.10    |
| tax effect, %/yr (never-sell basis)         | **+0.27**        | +0.29        | +0.32              | -0.11    |
| tracking error vs rule                      | **1.02%**        | 1.41%        | 1.02%              | 4.60%    |
| trailing 12 months, log return              | **+0.046**       | +0.046       | +0.046             | +0.087   |
| max drawdown (log)                          | **-0.437**       | -0.444       | -0.440             | -0.433   |
| losses harvested                            | **$22,459**      | $24,810      | $30,050            | —        |
| washed by own trades                        | **$0**           | $0           | $0                 | —        |
| orders / fill rate                          | **2,355 / 100%** | 2,656 / 100% | 6,257 posted / 55% | —        |

**acceptance (met):**

- zero self-inflicted wash sales
- 100% fill rate
- higher after-tax return than both drafts, on both the sell-everything and never-sell measures
- lower tracking error than the dec 2 draft (1.02% vs 1.41%), level with the first draft (1.02%). SpaceX is no longer stuck underweight: 4.7% held vs 5.2% target on dec 1, against 1.7% in the dec 2 draft
- fewer orders (2,355 vs 2,656 vs 6,257)
- fewer tunable constants: γ and κ, instead of γ, κ, the 3% candidate trigger, the 2.5-point trim override, friday trims, the $250 trim floor, the $100 cash floor and the $5 order floor
- the decision code is 58 lines (vs 64)

**honest notes:**

- the never-sell tax effect is +0.27%/yr (vs +0.29 and +0.32 in the drafts). the higher κ makes harvesting pickier ($22.5k of losses over ten years vs $24.8k and $30.1k). the after-tax totals still come out ahead, because less trading also means fewer gains realized.
- switching the cash constraint from = to ≤ cost 0.03 points a year after tax in this backtest (16.58 vs 16.61 sell-all) and cut 243 orders. the gain is robustness: the solve can't fail or force a buy.
- 5 former members are still held on dec 1 at small gains (NFLX, ABT, AMGN, BABA, HON, about $7.7k, or 1.8% of the account). selling them would realize gains for little tracking benefit, so the deadband keeps them until a loss or a bigger gap makes selling worth it.
- with market orders, the $1 minimum in place of the $100 floor, κ as the one fill cost and every amount an exact decimal (sales half-even to the millionth of a share, purchases down to the cent), the sim report's replay over the same ten years gives 18.83%/yr pre-tax, 16.82%/yr after tax (sell all), 19.08%/yr never selling, tracking error 1.18% and $21,670 harvested, over 5,357 orders, all filled, and no loss washed: a sale names its lots, and no sale goes out beside a purchase it could wash with. the bot's own day over the same history, against the simulated broker, sends 5,637 orders with no violation, crash, held day or halted solve. more, smaller orders keep the account closer to the index day to day at no cost the optimizer does not weigh.
- with each lot priced from the year's own tax (§4.2) and the lots named after the solve (§4.4.2), the replay gives 18.38%/yr pre-tax, 16.45%/yr after tax (sell all), 18.71%/yr never selling, tracking error 1.07% and $24,117 harvested, over 5,192 orders, all filled, and no loss washed; the bot's own day sends 5,058 orders with no violation, crash, held day or halted solve. the pre-tax rate moves by a few tenths between runs that trade differently (a 1.1% tracking error wanders about ±0.35%/yr over ten years), so the measure to compare is what tax takes: +0.33 points a year never selling (+0.25 under the table) and −1.94 selling all (−2.01). the history starts with no carry; started with a $250,000 short-term carry, the replay realizes gains against it while it lasts, since a gain then costs only the carry's discounted worth, harvests $115,718, tracks at 1.17%, washes nothing, and ends with $71,978 still carried (19.06%/yr after tax selling all, against 18.50%/yr pre-tax).
- with limited margin (§4.3, §5) and the net-purchase side lock (§4.4.1), the replay over the same 2,514 days under today's edition gives 18.47%/yr pre-tax, 16.53%/yr after tax (sell all), 18.78%/yr never selling (+0.31%/yr tax effect), tracking error 0.87% (down from 1.07%) and $30,929 harvested (up 28% from $24,117), over 7,015 orders, all filled, and $0 washed; the bot's own live path sends 6,678 orders (final value $410,858) with 0 violations, 0 crashes, 0 held days and 0 halted solves.
- a rebalance sale that sells a lot slightly under water counts as a harvest and starts a 31-day buy timeout for a few cents of tax credit. it's rare and harmless, so there's no rule for it.

**effect of the 1-year r&d screen:** membership differs from the 3-year screen on 888 of 2,514 days, all before 2021-03. examples: Apple joins a year earlier (late 2016); Boeing and 3M are in longer; Abbott, Texas Instruments and Thermo Fisher are out longer. the number of membership changes over ten years is the same. in the trailing year, and on 2026-12-01, the two screens give identical members.

**ongoing acceptance:**

- the sim's report (`pnpm --filter @rdx25/sim report`) runs the replay and the bot's real day over the whole history: no wash the ledger did not record, 100% fill, and no violation, crash, held day or halted solve.
- live, first 6 months: the ledger reconciles every tick, no unpredicted wash sales on Robinhood statements, and no manual intervention in months 4–6.

---

## 12. risks

| risk                                                                | mitigation                                                                                                                                    |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| MCP beta/schema changes                                             | a single adapter, schema snapshot tests, dry-run gate                                                                                         |
| the broker relieves other lots than a sale names                    | §9 check 1. the lot-by-lot reconcile holds the next day and names the lots apart                                                              |
| wash sale via another account or DRIP                               | every account of the login scanned, IRA hard block, DRIP off + preflight                                                                      |
| bad SEC data                                                        | as-filed values, split correction, ±20% cross-check, cited overrides                                                                          |
| concentration (top 10 ≈ 76%)                                        | accepted by design                                                                                                                            |
| single-year underperformance (e.g. dec 2025 – jun 2026)             | accepted; full cap weight on new mega-listings is the point of the rule                                                                       |
| rule tinkering                                                      | 30-day delay on rule changes; the backtest must pass before any core change                                                                   |
| IPO allocation larger than target                                   | 30-day lock; the optimizer stops buying the name and fills other gaps; request = target by default                                            |
| a member just added with no cash to buy it (e.g. Anthropic, nov 25) | accepted; it fills from the next deposits and sale proceeds                                                                                   |
| bug                                                                 | dry-run, approvals, caps, pre-trade review, kill switch, replayable days                                                                      |
| a ledger row deleted (grizzle grants DELETE on immutable tables)    | accepted for v1: the bot's code never deletes, every tick reconciles against Robinhood, and `adopt.ts` rebuilds a lost ledger from the broker |

---

## 13. reference: november 2026 and dec 1 in the backtest

### 13.1 the trailing year (2025-12-01 → 2026-12-01)

- return: +0.046 log (QQQ +0.087). all of the gap opened before SpaceX listed: dec 1 → jun 11 the bot returned +0.091 vs QQQ +0.153, with the rule index itself at +0.103. from the SpaceX listing to dec 1 the bot beat QQQ, −0.044 vs −0.066.
- orders: 121 buys ($55,420), 67 harvests ($38,259 sold, −$3,679 realized), 6 trims ($1,337, +$22). zero washed.
- membership: identical under the 1-year and 3-year r&d screens for every day of the year.
- SpaceX: bought from jun 23 through nov 23 as it fell and partly recovered. never frozen; 4.7% held vs 5.2% target on dec 1.

### 13.2 every order in november 2026

account ≈ $411k. all orders filled at the close.

| date   | ticker | action         | fill    | amount | realized |
| ------ | ------ | -------------- | ------- | ------ | -------- |
| Nov 02 | ARM    | sell (harvest) | $196.69 | $544   | −$265    |
| Nov 02 | SPCX   | buy            | $136.44 | $1,391 |          |
| Nov 03 | SPCX   | buy            | $141.38 | $544   |          |
| Nov 05 | AVGO   | sell (harvest) | $291.38 | $890   | −$35     |
| Nov 05 | AMAT   | sell (harvest) | $319.09 | $2,320 | −$363    |
| Nov 05 | LRCX   | sell (harvest) | $185.11 | $2,203 | −$301    |
| Nov 06 | AMD    | buy            | $449.26 | $609   |          |
| Nov 06 | MU     | buy            | $690.35 | $2,561 |          |
| Nov 06 | SPCX   | buy            | $134.34 | $2,243 |          |
| Nov 19 | SPCX   | buy            | $138.50 | $150   |          |
| Nov 20 | BABA   | sell (trim)    | $81.04  | $246   | +$10     |
| Nov 20 | INTC   | sell (harvest) | $51.25  | $1,443 | −$354    |
| Nov 23 | AMD    | buy            | $453.69 | $285   |          |
| Nov 23 | SPCX   | buy            | $133.42 | $1,410 |          |

14 orders: 8 buys, 5 harvests banking −$1,319, and 1 small trim of alibaba, a former member. SpaceX was trading below some lots' cost; the dec 2 draft froze it, while here the optimizer kept buying it because it was underweight ($5,738 over five days). each buy locks SpaceX's losing lots for 30 days. arm, broadcom, applied materials, lam research and intel were harvested at losses; each is now in a 31-day buy timeout. anthropic entered the index on nov 25, after its five-day window. the month's cash was already invested, so it was still unowned on dec 1. it gets bought from the next deposits.

### 13.3 target vs held, 2026-12-01

| name                 | target | held  | gap (pts) |
| -------------------- | ------ | ----- | --------- |
| AAPL                 | 14.1%  | 15.4% | +1.3      |
| NVDA                 | 10.4%  | 11.0% | +0.6      |
| GOOGL                | 10.3%  | 10.6% | +0.3      |
| MSFT                 | 9.8%   | 9.4%  | -0.4      |
| AMZN                 | 7.8%   | 8.4%  | +0.5      |
| TSM                  | 5.4%   | 6.1%  | +0.7      |
| SPCX                 | 5.2%   | 4.7%  | -0.5      |
| META                 | 4.6%   | 4.8%  | +0.3      |
| AVGO                 | 4.5%   | 4.5%  | -0.0      |
| ANT                  | 4.1%   | 0.0%  | -4.1      |
| TSLA                 | 3.8%   | 4.3%  | +0.5      |
| LLY                  | 3.6%   | 3.7%  | +0.1      |
| MU                   | 2.3%   | 2.7%  | +0.4      |
| AMD                  | 2.1%   | 2.4%  | +0.3      |
| JNJ                  | 1.8%   | 1.3%  | -0.5      |
| ASML                 | 1.4%   | 2.2%  | +0.8      |
| ABBV                 | 1.4%   | 1.1%  | -0.3      |
| PLTR                 | 1.2%   | 1.0%  | -0.2      |
| CSCO                 | 1.1%   | 1.1%  | +0.0      |
| MRK                  | 1.0%   | 0.6%  | -0.3      |
| INTC                 | 0.9%   | 0.0%  | -0.9      |
| ORCL                 | 0.9%   | 1.0%  | +0.1      |
| PANW                 | 0.9%   | 0.2%  | -0.7      |
| NVS                  | 0.8%   | 0.6%  | -0.2      |
| AZN                  | 0.8%   | 1.0%  | +0.2      |
| NFLX (former member) | 0.0%   | 0.7%  | +0.7      |
| ABT (former member)  | 0.0%   | 0.6%  | +0.6      |
| AMGN (former member) | 0.0%   | 0.3%  | +0.3      |
| BABA (former member) | 0.0%   | 0.2%  | +0.2      |
| HON (former member)  | 0.0%   | 0.1%  | +0.1      |

the largest gaps are anthropic (−4.1, just added) and apple (+1.3). trimming apple would realize gains, and at this size the tax costs more than the drift, so the deadband holds it. the former members are held at small gains for the same reason.

---

## 14. build sequence

the order the TypeScript build lands in. each step ends green on `pnpm check` and its own tests, committed straight to `main`. §14.1 to §14.4 are done (2026-12-02); §9 and §10 are the owner's.

### 14.1 workspace baseline

strict pnpm + Turborepo workspace on Node 26 (type stripping), PostgreSQL 19 (`toolchain-pg`), Rust (`wasm32-wasip1`), and the shared `vendor/toolchain`, `vendor/grizzle`, and `vendor/email` submodules.

### 14.2 freeze the golden data

from the python prototype, once: the backtest's inputs (daily prices and dividends, total-cap share counts by class, the r&d table with filing dates, QQQ's total return, deposits) and its outputs (daily membership, daily account and side-account values, the full order log, §11's metrics) written as JSON lines into `packages/backtest/golden/`, with a manifest of row counts and sha256 digests. the python code is retired after this; the prototype is not maintained alongside.

### 14.3 port, each against the golden data

1. `core/rules.ts`: membership must equal the golden membership on every one of 2,514 days.
2. `core/covariance.ts`: Ledoit–Wolf matrices within 1e-10 of the prototype's on sampled days.
3. `qp` crate + `core/decide.ts`: on recorded daily states, the solution's buys and sells within $1 of the prototype's.
4. `core/tax.ts`: realized gains, wash adjustments and year-end taxes equal the golden ledger to the cent.
5. `packages/backtest`: the full run met §11's parity bar (±0.2%/yr on every rate, 0 self-inflicted wash sales, 100% fill).

the prototype, its outputs and the parity suite were then deleted: the wash lock now spans every purchase, held or sold (§4.1), every sale names the lots the decision walked (§5), and the problem is solved in shares of V (§4.3), so the port decides better than the prototype did and is held to its own properties and the simulation instead. `history/` keeps the inputs.

### 14.4 live plumbing

`ledger` (schema, roles, migrations, test-cluster suite) → `adapters` (oauth, robinhood, sec, against recorded transcripts) → `emails` (.tsx templates + their build task) → `bot` (tick, gates, digest) → Cloudflare Workers (crons, bindings, WebSocket database gate, Gmail WIF) → §9 checks on the real account → §10 cutover.

### 14.5 open items

1. **the ledger's backup.** rdx25 runs no backup job of its own (§8.4); PostgreSQL cluster backups are handled by the cluster operator.

---

## 15. definitions

- **cap weight:** price × total shares across all classes, not float-adjusted.
- **tax effect:** after-tax money-weighted continuous return (no final liquidation) minus the pre-tax one.
- **tracking error:** annualized standard deviation of (portfolio daily return − rule-index daily return).
- **harvest:** a sale that realizes a loss. after a harvest, that issuer is in a 31-day buy timeout.
- **deadband:** the range of drift and loss the optimizer ignores because acting would cost more (κ) than it gains.
- **trim:** a sale that realizes a gain.
