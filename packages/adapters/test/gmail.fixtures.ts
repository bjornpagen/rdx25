import { element, type Gen } from "@bjornpagen/testing/gen"
import { Option } from "effect"
import type { GmailRoute } from "#gmail.ts"

const OUTCOMES = [
	"accepted",
	"unbound",
	"rejected",
	"unavailable",
	"incomplete",
	"redirect"
] as const
type Outcome = (typeof OUTCOMES)[number]

export const outcomeGen: Gen<Outcome> = (source) => source.draw(element(OUTCOMES))

export const routeOf = (outcome: Outcome): GmailRoute =>
	outcome === "unbound"
		? Option.none()
		: Option.some({
				fetch: (url, init) => {
					if (
						url !== "https://gmail.googleapis.com/gmail/v1/users/me/messages/send" ||
						init.method !== "POST" ||
						init.redirect !== "manual" ||
						new Headers(init.headers).has("authorization")
					) {
						return Promise.reject(new Error("unexpected request"))
					}
					switch (outcome) {
						case "accepted":
							return Promise.resolve(Response.json({ id: "message", threadId: "thread" }))
						case "incomplete":
							return Promise.resolve(Response.json({ id: "message" }))
						case "rejected":
							return Promise.resolve(new Response(null, { status: 403 }))
						case "redirect":
							return Promise.resolve(new Response(null, { status: 302 }))
						case "unavailable":
							return Promise.reject(new Error("unavailable"))
					}
				}
			})
