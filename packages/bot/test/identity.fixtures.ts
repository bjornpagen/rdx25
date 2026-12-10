import { array, element, type Gen, int } from "@bjornpagen/testing/gen"
import { addDays, Cik, dayOf, LotId, Ticker } from "@rdx25/core/model"
import type { Universe } from "@rdx25/core/universe"
import type { Recorded } from "@rdx25/ledger/ledger"
import { Array as Arr, BigDecimal, Option } from "effect"
import type { Identities } from "#identity.ts"
import { cents, millionths } from "#test/bot.fixtures.ts"

/** A merger's predecessor and its successor, and the tickers each traded through. */
export const PREDECESSOR = Cik.make("0000000011")
export const SUCCESSOR = Cik.make("0000000012")
export const OLD_TICKER = Ticker.make("OLD")
export const NEW_TICKER = Ticker.make("NEW")

/** The configuration's identity: the predecessor is the successor, which trades through its own ticker. */
export const IDENTITIES: Identities = {
	of: new Map([[PREDECESSOR, SUCCESSOR]]),
	primary: new Map([[SUCCESSOR, NEW_TICKER]])
}

/** A snapshot read before the predecessor's listing ended: both CIKs are candidates, each under its own ticker. */
export const UNIVERSE: Universe = {
	candidates: Arr.map(
		[
			[PREDECESSOR, OLD_TICKER],
			[SUCCESSOR, NEW_TICKER]
		] as const,
		([cik, ticker]) => ({ cik, ticker, shares: 1_000_000, filings: [] })
	),
	hand: new Map(),
	refreshed: Option.getOrThrow(dayOf("2026-01-02"))
}

const FIRST = Option.getOrThrow(dayOf("2026-01-02"))

/** A day after every drawn purchase, through which the fold reads them. */
export const THROUGH = addDays(FIRST, 30)

/** One to six purchases on consecutive days, each under the predecessor's CIK or the successor's, in millionths and cents. */
export const purchasesGen: Gen<ReadonlyArray<Extract<Recorded, Readonly<{ kind: "Bought" }>>>> = (
	source
) =>
	Arr.map(
		source.draw(
			array(
				(inner) => ({
					cik: inner.draw(element([PREDECESSOR, SUCCESSOR] as const)),
					shares: inner.draw(int(1, 1_000_000_000)),
					price: inner.draw(int(100, 50_000))
				}),
				{ min: 1, max: 6 }
			)
		),
		(drawn, at) => {
			const shares = millionths(drawn.shares)
			const price = cents(drawn.price)
			return {
				kind: "Bought" as const,
				lot: LotId.make(`event bought-${String(at)}`),
				day: addDays(FIRST, at),
				cik: drawn.cik,
				shares,
				price,
				notional: BigDecimal.round(BigDecimal.multiply(shares, price), {
					scale: 6,
					mode: "half-even"
				}),
				fees: cents(0)
			}
		}
	)
