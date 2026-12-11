/**
 * The emails (§8.1–§8.3): every template renders a drawn payload to html and a plain-text part under a subject naming
 * its day; a quiet tick sends nothing; only the monthly digest carries the tax line, and it names the January 15
 * deadline exactly when withholding is short of the safe harbor, reckoned exactly; rolling slippage alerts above the
 * policy's ceiling and not at it; no amount is written as a signed zero; no text the bot hands in (a ticker, a gate's
 * facts, an alert, a server's reason) reaches the html as markup, a script or an image among them. The views are built
 * from source and laid out by the built templates (`pnpm build`), which Node runs where it cannot run `.tsx`. Oracles:
 * §8's thresholds, the safe harbor's definition and the sign rule of written numbers.
 */
import { assert } from "@bjornpagen/testing/assert"
import { property } from "@bjornpagen/testing/property"
import { isoOf } from "@rdx25/core/model"
import { Array as Arr, BigDecimal, Effect, Option, String as Str } from "effect"
import { render } from "#dist/templates.js"
import { dollars } from "#format.ts"
import { tickToSend } from "#send.ts"
import {
	amountsGen,
	deficitTickGen,
	digestGen,
	emailGen,
	hostile,
	signedZero,
	tickGen,
	viewOf,
	yearGone
} from "#test/emails.fixtures.ts"
import { digestView, tickView } from "#views.ts"

export const everyTemplateRenders = property.explore(emailGen, {
	needs: {},
	situations: [
		"a tick",
		"a weekly digest",
		"a monthly digest",
		"an alert",
		"a refresh",
		"hostile text"
	],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			const [view, day] = viewOf(drawn)
			c.note(
				drawn.kind === "tick"
					? "a tick"
					: drawn.kind === "alert"
						? "an alert"
						: drawn.kind === "refresh"
							? "a refresh"
							: drawn.digest.cadence.kind === "weekly"
								? "a weekly digest"
								: "a monthly digest"
			)
			const rendered = yield* render(view)
			const markup = Str.toLowerCase(rendered.html)
			assert.ok(
				!Str.includes("<script")(markup) && !Str.includes("<img")(markup),
				"no text the bot hands in becomes markup"
			)
			if (hostile(drawn)) {
				c.note("hostile text")
				assert.ok(Str.includes("&lt;")(rendered.html), "hostile text is laid out escaped")
			}
			assert.ok(Str.includes("</html>")(rendered.html), "the html is a whole document")
			assert.ok(Str.trim(rendered.text).length > 0, "the plain-text part says something")
			assert.ok(
				Str.includes(isoOf(day))(rendered.subject),
				`the subject ${rendered.subject} names the day ${isoOf(day)}`
			)
		}),
	oracle: {
		kind: "specification",
		name: "§8.1: an email is html, a plain-text part and a subject naming its day"
	},
	kept: [],
	kills: [
		{
			file: "packages/emails/src/views.ts",
			original: `\t\tsubject: \`rdx25 tick \${isoOf(tick.day)}\${mode}: \${summary}\`,`,
			replacement: `\t\tsubject: \`rdx25 tick\${mode}: \${summary}\`,`,
			why: "The tick's subject no longer says which day it reports."
		},
		{
			file: "packages/emails/src/views.ts",
			original: `\t\tsubject: \`rdx25 \${cadence} digest \${isoOf(digest.day)}\`,`,
			replacement: `\t\tsubject: \`rdx25 \${cadence} digest\`,`,
			why: "The digest's subject no longer says which day it reports."
		},
		{
			file: "packages/emails/src/views.ts",
			original: `\t\tsubject: \`rdx25 alert \${isoOf(alert.day)}: \${ALERT_TITLES[alert.trouble.kind]}\`,`,
			replacement: `\t\tsubject: \`rdx25 alert: \${ALERT_TITLES[alert.trouble.kind]}\`,`,
			why: "The alert's subject no longer says which day it reports."
		},
		{
			file: "packages/emails/src/views.ts",
			original: `\t\tsubject: \`rdx25 refresh \${isoOf(review.day)}: \${summary}\${reviewed}\`,`,
			replacement: `\t\tsubject: \`rdx25 refresh: \${summary}\${reviewed}\`,`,
			why: "The refresh's subject no longer says which day it refreshed."
		}
	]
})

export const quietTicksSendNothing = property.explore(tickGen, {
	needs: {},
	situations: [
		"a quiet day",
		"a fill",
		"a gate failure",
		"a dry run's decided orders",
		"an alert without a fill"
	],
	check: (_resources, c) => (tick) =>
		Effect.sync(() => {
			const verdict = tick.verdict
			const filled =
				verdict.kind === "traded" &&
				Arr.some(verdict.orders, (order) => order.outcome.kind === "filled")
			const held = verdict.kind === "held"
			const decided = verdict.kind === "dry-run" && verdict.orders.length > 0
			const alerted = tick.alerts.length > 0
			c.note(
				filled
					? "a fill"
					: held
						? "a gate failure"
						: decided
							? "a dry run's decided orders"
							: alerted
								? "an alert without a fill"
								: "a quiet day"
			)
			assert.equal(
				Option.isSome(tickToSend(tick)),
				filled || held || decided || alerted,
				"a tick email goes out exactly on a day with a fill, a failed gate, a dry run's orders or an alert"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§8.1: tick emails on days with a fill, a failed gate or an alert"
	},
	kept: [],
	kills: [
		{
			file: "packages/emails/src/send.ts",
			original: '\t\tcase "held":\n\t\t\treturn true',
			replacement: '\t\tcase "held":\n\t\t\treturn false',
			why: "A day whose gates failed and that filled nothing sends no email."
		},
		{
			file: "packages/emails/src/send.ts",
			original: "\t\t\treturn tick.verdict.orders.length > 0",
			replacement: "\t\t\treturn false",
			why: "A dry run's decided orders send no email, so the shadow weeks go unread."
		}
	]
})

export const taxLineMonthly = property.explore(digestGen, {
	needs: {},
	situations: [
		"a weekly digest",
		"a monthly digest on pace",
		"a monthly digest short of the safe harbor"
	],
	check: (_resources, c) => (digest) =>
		Effect.gen(function* () {
			const rendered = yield* render(digestView(digest))
			const taxLine = Str.includes("Tax this year")(rendered.html)
			const deadline = Str.includes("January 15")(rendered.html)
			if (digest.cadence.kind === "weekly") {
				c.note("a weekly digest")
				assert.deepEqual([taxLine, deadline], [false, false], "the weekly digest has no tax line")
				return
			}
			const tax = digest.cadence.tax
			const { gone, days } = yearGone(digest.day)
			const short = tax.withheld.pipe(
				BigDecimal.multiply(BigDecimal.fromBigInt(days)),
				BigDecimal.isLessThan(
					tax.safeHarbor.pipe(
						BigDecimal.multiply(tax.lastYearTax),
						BigDecimal.multiply(BigDecimal.fromBigInt(gone))
					)
				)
			)
			c.note(short ? "a monthly digest short of the safe harbor" : "a monthly digest on pace")
			assert.deepEqual(
				[taxLine, deadline],
				[true, short],
				"the monthly digest has the tax line, and names January 15 exactly when withholding is short"
			)
		}),
	oracle: {
		kind: "specification",
		name: "§8.2: the monthly tax line, and the safe harbor's share of last year's tax withheld evenly through the year"
	},
	kept: [],
	kills: [
		{
			file: "packages/emails/src/views.ts",
			original:
				'\t\t\t...(digest.cadence.kind === "monthly" ? [taxSection(digest.cadence.tax, digest.day)] : [])',
			replacement: "\t\t\t...[]",
			why: "The monthly digest loses its tax line."
		},
		{
			file: "packages/emails/src/send.ts",
			original: "\t\tonPace: BigDecimal.isGreaterThanOrEqualTo(tax.withheld, due)",
			replacement: "\t\tonPace: BigDecimal.isGreaterThanOrEqualTo(tax.withheld, required)",
			why: "Withholding on pace for the year so far reads as short until it covers the whole year."
		},
		{
			file: "packages/emails/src/send.ts",
			original: "\tconst required = BigDecimal.multiply(tax.safeHarbor, tax.lastYearTax)",
			replacement:
				"\tconst required = BigDecimal.fromNumberUnsafe(BigDecimal.toNumberUnsafe(tax.safeHarbor) * BigDecimal.toNumberUnsafe(tax.lastYearTax))",
			why: "The safe harbor reckoned in doubles: 110% of $100 is $110.00000000000001, and withholding of exactly $110 reads as short."
		},
		{
			file: "packages/emails/src/send.ts",
			original: "\tconst required = BigDecimal.multiply(tax.safeHarbor, tax.lastYearTax)",
			replacement:
				"\tconst required = BigDecimal.multiply(BigDecimal.make(11n, 1), tax.lastYearTax)",
			why: "The safe harbor is fixed at 110% in the emails, whatever the configuration states."
		}
	]
})

export const slippageAlertsAboveCeiling = property.explore(digestGen, {
	needs: {},
	situations: ["above the ceiling", "at the ceiling", "below the ceiling", "no fills"],
	check: (_resources, c) => (digest) =>
		Effect.gen(function* () {
			const rendered = yield* render(digestView(digest))
			const alerted = Str.includes("Slippage above")(rendered.html)
			const ceiling = digest.limits.slippageCeiling
			const expected = Option.match(digest.execution, {
				onNone: () => {
					c.note("no fills")
					return false
				},
				onSome: (execution) => {
					c.note(
						execution.weighted > ceiling
							? "above the ceiling"
							: execution.weighted === ceiling
								? "at the ceiling"
								: "below the ceiling"
					)
					return execution.weighted > ceiling
				}
			})
			assert.equal(
				alerted,
				expected,
				"the digest alerts on rolling slippage above the policy's ceiling, and not at it"
			)
		}),
	oracle: { kind: "specification", name: "§8.2: rolling slippage above 5 bp → alert" },
	kept: [],
	kills: [
		{
			file: "packages/emails/src/send.ts",
			original:
				"export const slippageHigh = (weighted: number, ceiling: number): boolean => weighted > ceiling",
			replacement:
				"export const slippageHigh = (weighted: number, ceiling: number): boolean => weighted >= ceiling",
			why: "Slippage of exactly the ceiling alerts."
		},
		{
			file: "packages/emails/src/send.ts",
			original:
				"export const slippageHigh = (weighted: number, ceiling: number): boolean => weighted > ceiling",
			replacement:
				"export const slippageHigh = (weighted: number, ceiling: number): boolean => weighted > 5",
			why: "The ceiling is fixed at 5 bp in the emails, whatever the configuration states."
		}
	]
})

export const noSignedZero = property.explore(amountsGen, {
	needs: {},
	situations: ["a tick", "a digest", "an alert"],
	check: (_resources, c) => (drawn) =>
		Effect.gen(function* () {
			c.note(drawn.kind === "tick" ? "a tick" : drawn.kind === "digest" ? "a digest" : "an alert")
			const [view] = viewOf(drawn)
			const rendered = yield* render(view)
			const words = Arr.flatMap(Str.split("\n")(rendered.text), Str.split(" "))
			assert.deepEqual(
				Arr.filter(words, signedZero),
				[],
				"a number is signed by what is written, so nothing that writes as zero carries a sign"
			)
		}),
	oracle: {
		kind: "specification",
		name: "a written number's sign is the sign of the number as written: zero has none"
	},
	kept: [],
	kills: [
		{
			file: "packages/emails/src/format.ts",
			original: 'const signedDollarsFormat = lazy(() => currency("exceptZero"))',
			replacement: 'const signedDollarsFormat = lazy(() => currency("auto"))',
			why: "A loss of less than half a cent is written -$0.00."
		},
		{
			file: "packages/emails/src/format.ts",
			original: 'const signedDollarsFormat = lazy(() => currency("exceptZero"))',
			replacement: 'const signedDollarsFormat = lazy(() => currency("always"))',
			why: "Nothing realized is written +$0.00."
		},
		{
			file: "packages/emails/src/format.ts",
			original: 'const pointsFormat = lazy(() => fixed(1, "exceptZero"))',
			replacement: 'const pointsFormat = lazy(() => fixed(1, "auto"))',
			why: "A weight a hair under its target is written -0.0 points off it."
		},
		{
			file: "packages/emails/src/format.ts",
			original: 'const logReturnFormat = lazy(() => fixed(3, "exceptZero"))',
			replacement: 'const logReturnFormat = lazy(() => fixed(3, "auto"))',
			why: "A return a hair under nothing is written -0.000."
		}
	]
})

export const deficitNamedExactly = property.explore(deficitTickGen, {
	needs: {},
	situations: ["a cent owed", "dollars owed"],
	check:
		(_resources, c) =>
		({ tick, owed }) =>
			Effect.gen(function* () {
				c.note(
					BigDecimal.isLessThan(owed, BigDecimal.fromBigInt(1n)) ? "a cent owed" : "dollars owed"
				)
				const rendered = yield* render(tickView(tick))
				assert.ok(
					Str.includes(`owes ${dollars(owed)}`)(rendered.text),
					`a day held on a deficit names what the account owes, ${dollars(owed)}, to the cent`
				)
			}),
	oracle: { kind: "specification", name: "§5.1 and §8.1: a held day names its deficit exactly" },
	kept: [],
	kills: [
		{
			file: "packages/emails/src/views.ts",
			original: `\t\t\treturn \`settled cash: the account owes \${dollars(failure.owed)}; nothing is bought or sold until it is settled\``,
			replacement: `\t\t\treturn \`settled cash: the account owes money; nothing is bought or sold until it is settled\``,
			why: "A held day says the account owes cash but not how much, so the owner cannot settle it from the email."
		}
	]
})
