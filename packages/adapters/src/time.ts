import { addDays, type Day, firstOfYear, IsoDay } from "@rdx25/core/model"
import { regex } from "arkregex"
import { DateTime, Duration, Schema, SchemaGetter } from "effect"

/** The time zone the market's days are read in. */
export const MARKET_ZONE = "America/New_York"

/** The day every count of days starts from: 1970-01-01, the epoch's own day. */
const EPOCH = firstOfYear(1970)

/** The milliseconds of one day of the epoch's count, which no leap second interrupts. */
const DAY_MILLIS = Duration.toMillis(Duration.days(1))

/** The day a count of milliseconds from the epoch falls on, counted the same way. */
const dayOfMillis = (millis: number): Day => addDays(EPOCH, Math.floor(millis / DAY_MILLIS))

/**
 * The trading day an instant falls on, in New York: the day of its wall clock there, the instant moved by New York's
 * offset from UTC at that instant.
 */
export const marketDayOf = (instant: DateTime.DateTime): Day =>
	dayOfMillis(
		DateTime.toEpochMillis(instant) +
			instant.pipe(DateTime.setZoneNamedUnsafe(MARKET_ZONE), DateTime.zonedOffset)
	)

/** An instant a service writes, with its time of day and its offset: when an order was made or a quote taken. */
export const Instant = Schema.String.check(
	Schema.isPattern(
		regex(
			"^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}(:[0-9]{2}(\\.[0-9]{1,9})?)?(Z|[+-][0-9]{2}:[0-9]{2})$"
		)
	)
).pipe(Schema.decodeTo(Schema.DateTimeUtcFromString))

/**
 * The trading day a moment a service writes falls on: a date alone is that day, and an instant the New York day it
 * falls on, since a lot bought or a sale closed at 20:00 in New York is already the next day in UTC.
 */
export const MarketDay = Schema.Union([
	IsoDay,
	Instant.pipe(
		Schema.decodeTo(Schema.toType(IsoDay), {
			decode: SchemaGetter.transform(marketDayOf),
			encode: SchemaGetter.forbidden(
				() => "a trading day is read from an instant, never written as one"
			)
		})
	)
])

/**
 * The day a daily bar is labelled with: the broker writes a bar from the UTC midnight that begins its day, so a bar
 * begins at a midnight and its day is that instant's UTC date. A bar beginning at any other instant is refused, never
 * read by the characters of its date.
 */
export const BarDay = Instant.pipe(
	Schema.check(
		Schema.makeFilter(
			(begins: DateTime.Utc) =>
				DateTime.toEpochMillis(begins) % DAY_MILLIS === 0 || "a bar beginning at a UTC midnight"
		)
	),
	Schema.decodeTo(Schema.toType(IsoDay), {
		decode: SchemaGetter.transform((begins: DateTime.Utc) =>
			begins.pipe(DateTime.toEpochMillis, dayOfMillis)
		),
		encode: SchemaGetter.transform((day: Day) => DateTime.makeUnsafe((day - EPOCH) * DAY_MILLIS))
	})
)
