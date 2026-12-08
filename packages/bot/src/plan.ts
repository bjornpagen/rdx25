import { covariance } from "@rdx25/core/covariance"
import type { Day, Issuer } from "@rdx25/core/model"
import { Array as Arr, BigDecimal, Option, Order } from "effect"

/**
 * The membership changes over a run of persisted memberships, oldest first: each join and each departure between one
 * day's members and the next's (§8: at most five a week, or manual review).
 */
export const membershipChanges = (memberships: ReadonlyArray<ReadonlyArray<string>>): number =>
	Arr.reduce(Arr.zip(memberships, Arr.drop(memberships, 1)), 0, (count, [before, after]) => {
		const was = new Set(before)
		const is = new Set(after)
		return (
			count +
			Arr.filter(after, (member) => !was.has(member)).length +
			Arr.filter(before, (member) => !is.has(member)).length
		)
	})

/**
 * The covariance of any list of issuers from daily closes (§4.3), an estimate made in floating point from the exact
 * closes: the window's trading days are the last `window + 1` days any issuer has a close on, through today, and an
 * issuer without a close on one of them has none there.
 */
export const covarianceFrom =
	(closes: ReadonlyMap<Issuer, ReadonlyMap<Day, BigDecimal.BigDecimal>>, window: number) =>
	(issuers: ReadonlyArray<Issuer>): ReturnType<typeof covariance> => {
		const days = new Set<Day>()
		for (const byDay of closes.values()) {
			for (const day of byDay.keys()) {
				days.add(day)
			}
		}
		const rows = Arr.takeRight(Arr.sort(Arr.fromIterable(days), Order.Number), window + 1)
		return covariance(
			Arr.map(rows, (day) =>
				Arr.map(issuers, (issuer) =>
					Option.map(
						Option.fromUndefinedOr(closes.get(issuer)?.get(day)),
						BigDecimal.toNumberUnsafe
					)
				)
			)
		)
	}
