import { type Day, issuerOfCik } from "@rdx25/core/model"
import type { TaxLaw } from "@rdx25/core/policy"
import { fold } from "@rdx25/core/tax"
import type { GateFailure } from "@rdx25/emails/payloads"
import { eventOf, type Recorded } from "@rdx25/ledger/ledger"
import { Array as Arr, Result } from "effect"
import type { RecordedSplit } from "#events.ts"
import { lotPairs } from "#gates.ts"
import { cikAs, type Identities, recordedAs } from "#identity.ts"
import type { BrokerLot } from "#inputs.ts"

/**
 * A split the owner would record, checked against the broker before it is (§6.1): the broker's lots of the issuer
 * already agree with the ledger's, so there is nothing to record; they agree once the split follows the ledger's
 * history, so it is the split the broker applied; or they still differ, with the reconcile's finding.
 */
export type SplitChecked =
	| Readonly<{ kind: "agreed-before" }>
	| Readonly<{ kind: "agrees"; event: RecordedSplit }>
	| Readonly<{ kind: "apart"; failures: Arr.NonEmptyReadonlyArray<GateFailure> }>

/** What the check reads besides the account: the tax law the fold settles years by, and the identities. */
export type SplitRules = Readonly<{ law: TaxLaw; identities: Identities }>

/** The account the check reads: the ledger's history, the broker's lots and the day the fold reads them through. */
type SplitAccount = Readonly<{
	history: ReadonlyArray<Recorded>
	brokerLots: ReadonlyArray<BrokerLot>
	through: Day
}>

/** The split's issuer's lots as the fold of `events` leaves them, against the broker's lots of it, lot by lot. */
const apartOn = (
	rules: SplitRules,
	account: SplitAccount,
	split: RecordedSplit,
	events: ReadonlyArray<Recorded>
): ReadonlyArray<GateFailure> => {
	const issuer = issuerOfCik(cikAs(rules.identities, split.cik))
	const book = fold(
		rules.law,
		Arr.map(events, (event) => eventOf(recordedAs(rules.identities)(event))),
		account.through
	)
	return Result.match(lotPairs(book, account.brokerLots, issuer), {
		onSuccess: () => [],
		onFailure: (unpaired) => [{ gate: "lots-apart", issuer, ...unpaired }]
	})
}

/**
 * Whether `split`, recorded after the ledger's history, makes the ledger's lots of its issuer the broker's: no broker
 * tool reports a split, so the owner records it, and only a split that turns lots apart into lots that agree is the one
 * the broker applied. The fold reads events in the order recorded, so a fill recorded before the split and traded
 * after it would be split too; the reconcile then refuses it.
 */
export const splitChecked = (
	rules: SplitRules,
	account: SplitAccount,
	split: RecordedSplit
): SplitChecked => {
	if (apartOn(rules, account, split, account.history).length === 0) {
		return { kind: "agreed-before" }
	}
	return Arr.match(apartOn(rules, account, split, [...account.history, split]), {
		onEmpty: (): SplitChecked => ({ kind: "agrees", event: split }),
		onNonEmpty: (failures): SplitChecked => ({ kind: "apart", failures })
	})
}
