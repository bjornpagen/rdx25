import { renderEmail } from "@bjornpagen/email/render"
import { Effect, Schema } from "effect"
import { Layout } from "#layout.tsx"
import type { View } from "#views.ts"

/** An email ready to send: its subject, its email-safe html, and its plain-text part. */
export type Rendered = Readonly<{ subject: string; html: string; text: string }>

/** React Email could not render a view. */
export class RenderFailed extends Schema.TaggedError<
	RenderFailed,
	{ readonly brand: unique symbol }
>()("RenderFailed", {
	subject: Schema.String,
	message: Schema.String
}) {}

/** The tick email (§8.1): sent on a day with a fill, a failed gate or an alert. */
export function Tick(props: Readonly<{ view: View }>) {
	return (
		<Layout
			view={props.view}
			footer="rdx25's 15:30 tick. Mids are the 15:30 quotes; slippage is in log basis points, positive a cost."
		/>
	)
}

/** The weekly and monthly digest (§8.1). */
export function Digest(props: Readonly<{ view: View }>) {
	return (
		<Layout
			view={props.view}
			footer="rdx25's digest: weekly on Fridays after the tick, monthly on the first trading day with the year's tax line."
		/>
	)
}

/** An alert (§8.1), sent at once. */
export function Alert(props: Readonly<{ view: View }>) {
	return <Layout view={props.view} footer="rdx25 alert, sent as it happened." />
}

/** The refresh's review (§3.3, §8), sent after each refresh of SEC's facts. */
export function Refresh(props: Readonly<{ view: View }>) {
	return (
		<Layout
			view={props.view}
			footer="rdx25's refresh of SEC's facts: the issuers to review, each with what corrects it."
		/>
	)
}

const elementOf = (view: View) => {
	switch (view.kind) {
		case "tick":
			return <Tick view={view} />
		case "digest":
			return <Digest view={view} />
		case "alert":
			return <Alert view={view} />
		case "refresh":
			return <Refresh view={view} />
	}
}

/**
 * A view rendered in-process to email-safe html and its plain-text part (§8.1), the way every app of the owner's renders
 * one. Nothing is written to disk: the bot
 * sends what this returns.
 */
export const render = Effect.fn("rdx25.emails.render")(function* (view: View) {
	const element = elementOf(view)
	const failed = (cause: unknown) =>
		RenderFailed.make({ subject: view.subject, message: String(cause) })
	const { html, text } = yield* Effect.tryPromise({
		try: () => renderEmail(element),
		catch: failed
	})
	const rendered: Rendered = { subject: view.subject, html, text }
	return rendered
})
