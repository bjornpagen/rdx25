/**
 * The market's day of an instant (time.ts): whatever instant the broker writes in UTC, in daylight time or standard,
 * on the day the clocks change or just after a summer midnight, the adapter reads the day it is in New York. Oracle:
 * the federal daylight-saving rule, computed apart from any time-zone database.
 */
import { assert } from "@bjornpagen/testing/assert"
import { steeredAt } from "@bjornpagen/testing/gen"
import { property } from "@bjornpagen/testing/property"
import { isoOf } from "@rdx25/core/model"
import { DateTime, Effect, Schema } from "effect"
import { instantGen, nearChangeGen, summerMidnightGen } from "#test/time.fixtures.ts"
import { MarketDay, marketDayOf } from "#time.ts"

export const marketDayIsNewYorks = property.explore(
	steeredAt(instantGen, {
		"within three hours of a change of the clocks": nearChangeGen,
		"the first hour of a summer day in New York": summerMidnightGen
	}),
	{
		needs: {},
		situations: [
			"within three hours of a change of the clocks",
			"the first hour of a summer day in New York",
			"an evening already the next day in UTC"
		],
		check: (_resources, c) => (drawn) =>
			Effect.gen(function* () {
				if (drawn.nearChange) {
					c.note("within three hours of a change of the clocks")
				}
				if (drawn.hour === 0 && drawn.millis % 86_400_000 >= 4 * 3_600_000) {
					c.note("the first hour of a summer day in New York")
				}
				if (drawn.hour >= 19 && drawn.millis % 86_400_000 < 5 * 3_600_000) {
					c.note("an evening already the next day in UTC")
				}
				const instant = DateTime.makeUnsafe(drawn.millis)
				const decoded = yield* instant.pipe(DateTime.formatIso, Schema.decodeEffect(MarketDay))
				assert.deepEqual(
					[instant.pipe(marketDayOf, isoOf), isoOf(decoded)],
					[isoOf(drawn.day), isoOf(drawn.day)],
					"an instant reads as the day it is in New York"
				)
			}),
		oracle: {
			kind: "specification",
			name: "15 U.S.C. §260a: New York keeps daylight time from March's second Sunday to November's first"
		},
		kept: [],
		kills: [
			{
				file: "packages/adapters/src/time.ts",
				original: 'export const MARKET_ZONE = "America/New_York"',
				replacement: 'export const MARKET_ZONE = "Etc/GMT+5"',
				why: "A fixed standard offset puts every summer instant before 01:00 in New York on the day before."
			},
			{
				file: "packages/adapters/src/time.ts",
				original: "instant.pipe(DateTime.setZoneNamedUnsafe(MARKET_ZONE), DateTime.zonedOffset)",
				replacement: "0",
				why: "A fill or sale stamped after 19:00 in New York is read on the next day, as UTC."
			}
		]
	}
)
