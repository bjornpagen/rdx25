import * as Domain from "../domain/schemas.ts"
import type { SecurityRequirement } from "../runtime/auth.ts"
import type { MediaDeclaration } from "../runtime/negotiate.ts"
import type { OperationMeta } from "../runtime/output.ts"
import * as Serialize from "../runtime/serialize.ts"
import type { EventTable } from "../runtime/sse.ts"

export interface EditInput {
	readonly body: Serialize.Body
}

/**
 * Request builder for editor edit, not an HttpApi definition.
 */
export const edit = (input: EditInput): Serialize.Request =>
	Serialize.request("POST", {
		body: Serialize.body("application/json", input.body),
		cookies: [],
		headers: [
			Serialize.header(
				"grizzle-wire",
				Serialize.given("ed5e4172cda383e9d7fbc0204abda0e417dc17996e6f8dbdfb0ca276d1d9fabd"),
				{ explode: false, required: true }
			)
		],
		path: Serialize.path("/owner/editor/edit", []),
		query: []
	})

const editMedia: MediaDeclaration = {
	refused: {},
	request: ["application/json"],
	responses: { "200": ["text/event-stream"] }
}

const editSecurity: SecurityRequirement = []

const editEvents: EventTable = {
	"200": {
		"text/event-stream": {
			events: {
				end: {
					data: {
						json: Domain.ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema
					},
					role: "end"
				},
				error: {
					data: {
						json: Domain.ComponentsSchemasSharedE6iwgi7gafvlpgn7fhryddbr4k23shk54cwxdnhcrrkg4hfrs5fqPropertiesDataContentSchema
					},
					retryWhen: { equals: "safe", pointer: "/error/retry" },
					role: "error"
				},
				outcome: {
					data: { json: Domain.ComponentsSchemasEditorEditOutcomePropertiesDataContentSchema },
					role: "item"
				}
			},
			otherwise: { _tag: "Closed" }
		}
	}
}

export const editMeta: OperationMeta = {
	deprecated: false,
	displayName: "editor.edit",
	events: editEvents,
	media: editMedia,
	method: "POST",
	origin: { document: "owner.json", pointer: "/paths/~1owner~1editor~1edit/post" },
	pathTemplate: "/owner/editor/edit",
	requestIdHeader: { _tag: "Undeclared" },
	requiredHeaders: {},
	security: editSecurity,
	sensitiveHeaders: [],
	servers: { _tag: "Inherited" }
}

export interface EditionInput {
	readonly body: Serialize.Body
}

/**
 * Request builder for editor edition, not an HttpApi definition.
 */
export const edition = (input: EditionInput): Serialize.Request =>
	Serialize.request("POST", {
		body: Serialize.body("application/json", input.body),
		cookies: [],
		headers: [
			Serialize.header(
				"grizzle-wire",
				Serialize.given("0b2748fa34c9d487889ef7151ff36152d285f1ea74f6692fbadfe1f80f0aea6a"),
				{ explode: false, required: true }
			)
		],
		path: Serialize.path("/owner/editor/edition", []),
		query: []
	})

const editionMedia: MediaDeclaration = {
	refused: {},
	request: ["application/json"],
	responses: { "200": ["text/event-stream"] }
}

const editionSecurity: SecurityRequirement = []

const editionEvents: EventTable = {
	"200": {
		"text/event-stream": {
			events: {
				end: {
					data: {
						json: Domain.ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema
					},
					role: "end"
				},
				error: {
					data: {
						json: Domain.ComponentsSchemasShared4hdcaeryh7zozhakacn7ifllhevqmwma5rhght43ojspj6hrtnqaPropertiesDataContentSchema
					},
					retryWhen: { equals: "safe", pointer: "/error/retry" },
					role: "error"
				},
				ready: {
					data: {
						json: Domain.ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema
					},
					next: "end",
					role: "ready"
				},
				reset: {
					data: {
						json: Domain.ComponentsSchemasSharedS6omudvelxrlwu7ri3zae6cyikrbd6c45wbo6z53idisv6icrbtaPropertiesDataContentSchema
					},
					role: "item"
				},
				upsert: {
					data: { json: Domain.ComponentsSchemasEditorEditionUpsertPropertiesDataContentSchema },
					role: "item"
				}
			},
			otherwise: { _tag: "Closed" }
		}
	}
}

export const editionMeta: OperationMeta = {
	deprecated: false,
	displayName: "editor.edition",
	events: editionEvents,
	media: editionMedia,
	method: "POST",
	origin: { document: "owner.json", pointer: "/paths/~1owner~1editor~1edition/post" },
	pathTemplate: "/owner/editor/edition",
	requestIdHeader: { _tag: "Undeclared" },
	requiredHeaders: {},
	security: editionSecurity,
	sensitiveHeaders: [],
	servers: { _tag: "Inherited" }
}

export interface EditionsInput {
	readonly body: Serialize.Body
}

/**
 * Request builder for editor editions, not an HttpApi definition.
 */
export const editions = (input: EditionsInput): Serialize.Request =>
	Serialize.request("POST", {
		body: Serialize.body("application/json", input.body),
		cookies: [],
		headers: [
			Serialize.header(
				"grizzle-wire",
				Serialize.given("24c2e93397d99f6dc35746bc87030e1ae31d50a024aa3232c97abf644d9d6a4e"),
				{ explode: false, required: true }
			)
		],
		path: Serialize.path("/owner/editor/editions", []),
		query: []
	})

const editionsMedia: MediaDeclaration = {
	refused: {},
	request: ["application/json"],
	responses: { "200": ["text/event-stream"] }
}

const editionsSecurity: SecurityRequirement = []

const editionsEvents: EventTable = {
	"200": {
		"text/event-stream": {
			events: {
				end: {
					data: {
						json: Domain.ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema
					},
					role: "end"
				},
				error: {
					data: {
						json: Domain.ComponentsSchemasShared4hdcaeryh7zozhakacn7ifllhevqmwma5rhght43ojspj6hrtnqaPropertiesDataContentSchema
					},
					retryWhen: { equals: "safe", pointer: "/error/retry" },
					role: "error"
				},
				ready: {
					data: {
						json: Domain.ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema
					},
					next: "end",
					role: "ready"
				},
				reset: {
					data: {
						json: Domain.ComponentsSchemasSharedS6omudvelxrlwu7ri3zae6cyikrbd6c45wbo6z53idisv6icrbtaPropertiesDataContentSchema
					},
					role: "item"
				},
				upsert: {
					data: { json: Domain.ComponentsSchemasEditorEditionsUpsertPropertiesDataContentSchema },
					role: "item"
				}
			},
			otherwise: { _tag: "Closed" }
		}
	}
}

export const editionsMeta: OperationMeta = {
	deprecated: false,
	displayName: "editor.editions",
	events: editionsEvents,
	media: editionsMedia,
	method: "POST",
	origin: { document: "owner.json", pointer: "/paths/~1owner~1editor~1editions/post" },
	pathTemplate: "/owner/editor/editions",
	requestIdHeader: { _tag: "Undeclared" },
	requiredHeaders: {},
	security: editionsSecurity,
	sensitiveHeaders: [],
	servers: { _tag: "Inherited" }
}

export interface FactsInput {
	readonly body: Serialize.Body
}

/**
 * Request builder for editor facts, not an HttpApi definition.
 */
export const facts = (input: FactsInput): Serialize.Request =>
	Serialize.request("POST", {
		body: Serialize.body("application/json", input.body),
		cookies: [],
		headers: [
			Serialize.header(
				"grizzle-wire",
				Serialize.given("954ce00678a7012b566b1c8144b95ddeddca7d2acc35a61418e7f66601d393f8"),
				{ explode: false, required: true }
			)
		],
		path: Serialize.path("/owner/editor/facts", []),
		query: []
	})

const factsMedia: MediaDeclaration = {
	refused: {},
	request: ["application/json"],
	responses: { "200": ["text/event-stream"] }
}

const factsSecurity: SecurityRequirement = []

const factsEvents: EventTable = {
	"200": {
		"text/event-stream": {
			events: {
				end: {
					data: {
						json: Domain.ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema
					},
					role: "end"
				},
				error: {
					data: {
						json: Domain.ComponentsSchemasShared4hdcaeryh7zozhakacn7ifllhevqmwma5rhght43ojspj6hrtnqaPropertiesDataContentSchema
					},
					retryWhen: { equals: "safe", pointer: "/error/retry" },
					role: "error"
				},
				ready: {
					data: {
						json: Domain.ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema
					},
					next: "end",
					role: "ready"
				},
				reset: {
					data: {
						json: Domain.ComponentsSchemasSharedS6omudvelxrlwu7ri3zae6cyikrbd6c45wbo6z53idisv6icrbtaPropertiesDataContentSchema
					},
					role: "item"
				},
				upsert: {
					data: { json: Domain.ComponentsSchemasEditorFactsUpsertPropertiesDataContentSchema },
					role: "item"
				}
			},
			otherwise: { _tag: "Closed" }
		}
	}
}

export const factsMeta: OperationMeta = {
	deprecated: false,
	displayName: "editor.facts",
	events: factsEvents,
	media: factsMedia,
	method: "POST",
	origin: { document: "owner.json", pointer: "/paths/~1owner~1editor~1facts/post" },
	pathTemplate: "/owner/editor/facts",
	requestIdHeader: { _tag: "Undeclared" },
	requiredHeaders: {},
	security: factsSecurity,
	sensitiveHeaders: [],
	servers: { _tag: "Inherited" }
}

export interface StateInput {
	readonly body: Serialize.Body
}

/**
 * Request builder for editor state, not an HttpApi definition.
 */
export const state = (input: StateInput): Serialize.Request =>
	Serialize.request("POST", {
		body: Serialize.body("application/json", input.body),
		cookies: [],
		headers: [
			Serialize.header(
				"grizzle-wire",
				Serialize.given("9cf3cfb6cdcdac2dd38f74b3721f2c15a4a050bf857ddd4b18f77335f51271cc"),
				{ explode: false, required: true }
			)
		],
		path: Serialize.path("/owner/editor/state", []),
		query: []
	})

const stateMedia: MediaDeclaration = {
	refused: {},
	request: ["application/json"],
	responses: { "200": ["text/event-stream"] }
}

const stateSecurity: SecurityRequirement = []

const stateEvents: EventTable = {
	"200": {
		"text/event-stream": {
			events: {
				end: {
					data: {
						json: Domain.ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema
					},
					role: "end"
				},
				error: {
					data: {
						json: Domain.ComponentsSchemasSharedE6iwgi7gafvlpgn7fhryddbr4k23shk54cwxdnhcrrkg4hfrs5fqPropertiesDataContentSchema
					},
					retryWhen: { equals: "safe", pointer: "/error/retry" },
					role: "error"
				},
				outcome: {
					data: { json: Domain.ComponentsSchemasEditorStateOutcomePropertiesDataContentSchema },
					role: "item"
				}
			},
			otherwise: { _tag: "Closed" }
		}
	}
}

export const stateMeta: OperationMeta = {
	deprecated: false,
	displayName: "editor.state",
	events: stateEvents,
	media: stateMedia,
	method: "POST",
	origin: { document: "owner.json", pointer: "/paths/~1owner~1editor~1state/post" },
	pathTemplate: "/owner/editor/state",
	requestIdHeader: { _tag: "Undeclared" },
	requiredHeaders: {},
	security: stateSecurity,
	sensitiveHeaders: [],
	servers: { _tag: "Inherited" }
}
