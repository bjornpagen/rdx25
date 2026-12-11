import { Effect, Option } from "effect";
import { Command, Flag } from "effect/cli";
import * as Editor from "../api/editor.ts";
import * as Domain from "../domain/schemas.ts";
import * as Describe from "../runtime/describe.ts";
import * as Input from "../runtime/input.ts";
import * as Negotiate from "../runtime/negotiate.ts";
import * as Output from "../runtime/output.ts";

export const edit = Command.make(
  "edit",
  {
    body: Input.bodyFlag,
    bodyFile: Input.bodyFileFlag,
    factsInsert: Input.jsonFlag("facts.insert").pipe(Flag.withMetavar("json"), Flag.optional),
  },
  (flags) =>
    Input.mergeBody({
      body: flags.body,
      bodyFile: flags.bodyFile,
      constants: { "/params": "{}" },
      fields: {
        "/facts/insert": Option.match(flags.factsInsert, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
      },
      required: true,
      schema: Domain.Paths1owner1editor1editPostRequestBodyContentApplication1jsonSchema,
    }).pipe(
      Effect.flatMap((merged) => Editor.edit({ body: merged })),
      Effect.flatMap(Output.send(Editor.editMeta, Negotiate.byDeclaration)),
    ),
).pipe(
  Command.provideEffectDiscard(Output.recordRun("RDX25")),
  Command.withDescription(
    "It writes Alerts, Alias, Candidate, Decision, Depositary, Edition, HandIntensity, HandShares, Identity, IndexRule, Law, Listing, Operations, RdConcept, RdOverride, Recipient, Sender and Trading. It takes no params.",
  ),
  Command.withShortDescription("A write"),
  Command.annotate(Describe.Binding, {
    constants: [
      {
        location: "header",
        pointer: "/paths/~1owner~1editor~1edit/post/parameters/0",
        value: '"a405577d2850c8dfc9b38314a167664a017d39ed6740a30ed7413bf17f1bc87a"',
        wireName: "grizzle-wire",
      },
      {
        location: "body",
        pointer: "/paths/~1owner~1editor~1edit/post/requestBody/content/application~1json",
        value: "{}",
        wireName: "/params",
      },
    ],
    operation: Editor.editMeta,
    parameters: {
      "facts.insert": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edit/post/requestBody/content/application~1json/schema/properties/facts/properties/insert",
        wireName: "/facts/insert",
      },
    },
  }),
  Command.annotate(Output.Help, {
    arguments: {},
    flags: { "facts.insert": "body /facts/insert" },
    sections: [
      [
        "REQUEST",
        "POST /owner/editor/edit, body application/json (required), operationId editor.edit",
      ],
      ["AUTH", "no authentication"],
      ["RESPONSES", "200 text/event-stream. Non-2xx exits 1 (401/403 exit 3)"],
      [
        "CONSTANTS",
        'header grizzle-wire = "a405577d2850c8dfc9b38314a167664a017d39ed6740a30ed7413bf17f1bc87a"; body /params = {}',
      ],
    ],
  }),
);

export const edition = Command.make(
  "edition",
  {
    body: Input.bodyFlag,
    bodyFile: Input.bodyFileFlag,
    paramsAlertsEdition: Flag.String("params.alerts-edition").pipe(Flag.optional),
    paramsAliasesEdition: Flag.String("params.aliases-edition").pipe(Flag.optional),
    paramsCandidatesEdition: Flag.String("params.candidates-edition").pipe(Flag.optional),
    paramsDecisionEdition: Flag.String("params.decision-edition").pipe(Flag.optional),
    paramsDepositariesEdition: Flag.String("params.depositaries-edition").pipe(Flag.optional),
    paramsHandIntensitiesEdition: Flag.String("params.hand-intensities-edition").pipe(
      Flag.optional,
    ),
    paramsHandSharesEdition: Flag.String("params.hand-shares-edition").pipe(Flag.optional),
    paramsIdentitiesEdition: Flag.String("params.identities-edition").pipe(Flag.optional),
    paramsIndexRuleEdition: Flag.String("params.index-rule-edition").pipe(Flag.optional),
    paramsLawsEdition: Flag.String("params.laws-edition").pipe(Flag.optional),
    paramsListingsEdition: Flag.String("params.listings-edition").pipe(Flag.optional),
    paramsOperationsEdition: Flag.String("params.operations-edition").pipe(Flag.optional),
    paramsRdConceptsEdition: Flag.String("params.rd-concepts-edition").pipe(Flag.optional),
    paramsRdOverridesEdition: Flag.String("params.rd-overrides-edition").pipe(Flag.optional),
    paramsRecipientsEdition: Flag.String("params.recipients-edition").pipe(Flag.optional),
    paramsSenderEdition: Flag.String("params.sender-edition").pipe(Flag.optional),
    paramsTradingEdition: Flag.String("params.trading-edition").pipe(Flag.optional),
  },
  (flags) =>
    Input.mergeBody({
      body: flags.body,
      bodyFile: flags.bodyFile,
      constants: { "/facts": "{}" },
      fields: {
        "/params/alerts.edition": Option.match(flags.paramsAlertsEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/aliases.edition": Option.match(flags.paramsAliasesEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/candidates.edition": Option.match(flags.paramsCandidatesEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/decision.edition": Option.match(flags.paramsDecisionEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/depositaries.edition": Option.match(flags.paramsDepositariesEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/handIntensities.edition": Option.match(flags.paramsHandIntensitiesEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/handShares.edition": Option.match(flags.paramsHandSharesEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/identities.edition": Option.match(flags.paramsIdentitiesEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/indexRule.edition": Option.match(flags.paramsIndexRuleEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/laws.edition": Option.match(flags.paramsLawsEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/listings.edition": Option.match(flags.paramsListingsEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/operations.edition": Option.match(flags.paramsOperationsEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/rdConcepts.edition": Option.match(flags.paramsRdConceptsEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/rdOverrides.edition": Option.match(flags.paramsRdOverridesEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/recipients.edition": Option.match(flags.paramsRecipientsEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/sender.edition": Option.match(flags.paramsSenderEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
        "/params/trading.edition": Option.match(flags.paramsTradingEdition, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
      },
      required: true,
      schema: Domain.Paths1owner1editor1editionPostRequestBodyContentApplication1jsonSchema,
    }).pipe(
      Effect.flatMap((merged) => Editor.edition({ body: merged })),
      Effect.flatMap(Output.send(Editor.editionMeta, Negotiate.byDeclaration)),
    ),
).pipe(
  Command.provideEffectDiscard(Output.recordRun("RDX25")),
  Command.withDescription(
    "It takes the params alerts.edition, aliases.edition, candidates.edition, decision.edition, depositaries.edition, handIntensities.edition, handShares.edition, identities.edition, indexRule.edition, laws.edition, listings.edition, operations.edition, rdConcepts.edition, rdOverrides.edition, recipients.edition, sender.edition and trading.edition.",
  ),
  Command.withShortDescription("An answered read, once at the call's instant"),
  Command.annotate(Describe.Binding, {
    constants: [
      {
        location: "header",
        pointer: "/paths/~1owner~1editor~1edition/post/parameters/0",
        value: '"d6858810cc3b6dbf02b154192e7c5a64e24d32efdb8da221ad5f14e6245586cc"',
        wireName: "grizzle-wire",
      },
      {
        location: "body",
        pointer: "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json",
        value: "{}",
        wireName: "/facts",
      },
    ],
    operation: Editor.editionMeta,
    parameters: {
      "params.alerts-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/alerts.edition",
        wireName: "/params/alerts.edition",
      },
      "params.aliases-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/aliases.edition",
        wireName: "/params/aliases.edition",
      },
      "params.candidates-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/candidates.edition",
        wireName: "/params/candidates.edition",
      },
      "params.decision-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/decision.edition",
        wireName: "/params/decision.edition",
      },
      "params.depositaries-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/depositaries.edition",
        wireName: "/params/depositaries.edition",
      },
      "params.hand-intensities-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/handIntensities.edition",
        wireName: "/params/handIntensities.edition",
      },
      "params.hand-shares-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/handShares.edition",
        wireName: "/params/handShares.edition",
      },
      "params.identities-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/identities.edition",
        wireName: "/params/identities.edition",
      },
      "params.index-rule-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/indexRule.edition",
        wireName: "/params/indexRule.edition",
      },
      "params.laws-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/laws.edition",
        wireName: "/params/laws.edition",
      },
      "params.listings-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/listings.edition",
        wireName: "/params/listings.edition",
      },
      "params.operations-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/operations.edition",
        wireName: "/params/operations.edition",
      },
      "params.rd-concepts-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/rdConcepts.edition",
        wireName: "/params/rdConcepts.edition",
      },
      "params.rd-overrides-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/rdOverrides.edition",
        wireName: "/params/rdOverrides.edition",
      },
      "params.recipients-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/recipients.edition",
        wireName: "/params/recipients.edition",
      },
      "params.sender-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/sender.edition",
        wireName: "/params/sender.edition",
      },
      "params.trading-edition": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1edition/post/requestBody/content/application~1json/schema/properties/params/properties/trading.edition",
        wireName: "/params/trading.edition",
      },
    },
  }),
  Command.annotate(Output.Help, {
    arguments: {},
    flags: {
      "params.alerts-edition": "body /params/alerts.edition",
      "params.aliases-edition": "body /params/aliases.edition",
      "params.candidates-edition": "body /params/candidates.edition",
      "params.decision-edition": "body /params/decision.edition",
      "params.depositaries-edition": "body /params/depositaries.edition",
      "params.hand-intensities-edition": "body /params/handIntensities.edition",
      "params.hand-shares-edition": "body /params/handShares.edition",
      "params.identities-edition": "body /params/identities.edition",
      "params.index-rule-edition": "body /params/indexRule.edition",
      "params.laws-edition": "body /params/laws.edition",
      "params.listings-edition": "body /params/listings.edition",
      "params.operations-edition": "body /params/operations.edition",
      "params.rd-concepts-edition": "body /params/rdConcepts.edition",
      "params.rd-overrides-edition": "body /params/rdOverrides.edition",
      "params.recipients-edition": "body /params/recipients.edition",
      "params.sender-edition": "body /params/sender.edition",
      "params.trading-edition": "body /params/trading.edition",
    },
    sections: [
      [
        "REQUEST",
        "POST /owner/editor/edition, body application/json (required), operationId editor.edition",
      ],
      ["AUTH", "no authentication"],
      ["RESPONSES", "200 text/event-stream. Non-2xx exits 1 (401/403 exit 3)"],
      [
        "CONSTANTS",
        'header grizzle-wire = "d6858810cc3b6dbf02b154192e7c5a64e24d32efdb8da221ad5f14e6245586cc"; body /facts = {}',
      ],
    ],
  }),
);

export const editions = Command.make(
  "editions",
  { body: Input.bodyFlag, bodyFile: Input.bodyFileFlag },
  (flags) =>
    Input.mergeBody({
      body: flags.body,
      bodyFile: flags.bodyFile,
      constants: { "/facts": "{}", "/params": "{}" },
      fields: {},
      required: true,
      schema: Domain.SharedHsu62pzf53bmizrtbyk5lqcpqubusq4j34kbetzvujk3gz7ycfma,
    }).pipe(
      Effect.flatMap((merged) => Editor.editions({ body: merged })),
      Effect.flatMap(Output.send(Editor.editionsMeta, Negotiate.byDeclaration)),
    ),
).pipe(
  Command.provideEffectDiscard(Output.recordRun("RDX25")),
  Command.withDescription("It takes no params."),
  Command.withShortDescription("An answered read, once at the call's instant"),
  Command.annotate(Describe.Binding, {
    constants: [
      {
        location: "header",
        pointer: "/paths/~1owner~1editor~1editions/post/parameters/0",
        value: '"94e6fb1add43aefdad57f9a24f7e200dbd1a9610b9c2183d421ac28bb348c77b"',
        wireName: "grizzle-wire",
      },
      {
        location: "body",
        pointer: "/paths/~1owner~1editor~1editions/post/requestBody/content/application~1json",
        value: "{}",
        wireName: "/facts",
      },
      {
        location: "body",
        pointer: "/paths/~1owner~1editor~1editions/post/requestBody/content/application~1json",
        value: "{}",
        wireName: "/params",
      },
    ],
    operation: Editor.editionsMeta,
    parameters: {},
  }),
  Command.annotate(Output.Help, {
    arguments: {},
    flags: {},
    sections: [
      [
        "REQUEST",
        "POST /owner/editor/editions, body application/json (required), operationId editor.editions",
      ],
      ["AUTH", "no authentication"],
      ["RESPONSES", "200 text/event-stream. Non-2xx exits 1 (401/403 exit 3)"],
      [
        "CONSTANTS",
        'header grizzle-wire = "94e6fb1add43aefdad57f9a24f7e200dbd1a9610b9c2183d421ac28bb348c77b"; body /facts = {}; body /params = {}',
      ],
    ],
  }),
);

export const facts = Command.make(
  "facts",
  { body: Input.bodyFlag, bodyFile: Input.bodyFileFlag },
  (flags) =>
    Input.mergeBody({
      body: flags.body,
      bodyFile: flags.bodyFile,
      constants: { "/facts": "{}", "/params": "{}" },
      fields: {},
      required: true,
      schema: Domain.SharedHsu62pzf53bmizrtbyk5lqcpqubusq4j34kbetzvujk3gz7ycfma,
    }).pipe(
      Effect.flatMap((merged) => Editor.facts({ body: merged })),
      Effect.flatMap(Output.send(Editor.factsMeta, Negotiate.byDeclaration)),
    ),
).pipe(
  Command.provideEffectDiscard(Output.recordRun("RDX25")),
  Command.withDescription("It takes no params."),
  Command.withShortDescription("An answered read, once at the call's instant"),
  Command.annotate(Describe.Binding, {
    constants: [
      {
        location: "header",
        pointer: "/paths/~1owner~1editor~1facts/post/parameters/0",
        value: '"efbb7549e5fb19e0a34368d816c1b4c75070ab8af2957805593af677d7e86c80"',
        wireName: "grizzle-wire",
      },
      {
        location: "body",
        pointer: "/paths/~1owner~1editor~1facts/post/requestBody/content/application~1json",
        value: "{}",
        wireName: "/facts",
      },
      {
        location: "body",
        pointer: "/paths/~1owner~1editor~1facts/post/requestBody/content/application~1json",
        value: "{}",
        wireName: "/params",
      },
    ],
    operation: Editor.factsMeta,
    parameters: {},
  }),
  Command.annotate(Output.Help, {
    arguments: {},
    flags: {},
    sections: [
      [
        "REQUEST",
        "POST /owner/editor/facts, body application/json (required), operationId editor.facts",
      ],
      ["AUTH", "no authentication"],
      ["RESPONSES", "200 text/event-stream. Non-2xx exits 1 (401/403 exit 3)"],
      [
        "CONSTANTS",
        'header grizzle-wire = "efbb7549e5fb19e0a34368d816c1b4c75070ab8af2957805593af677d7e86c80"; body /facts = {}; body /params = {}',
      ],
    ],
  }),
);

export const state = Command.make(
  "state",
  {
    body: Input.bodyFlag,
    bodyFile: Input.bodyFileFlag,
    factsInsert: Input.jsonFlag("facts.insert").pipe(Flag.withMetavar("json"), Flag.optional),
  },
  (flags) =>
    Input.mergeBody({
      body: flags.body,
      bodyFile: flags.bodyFile,
      constants: { "/params": "{}" },
      fields: {
        "/facts/insert": Option.match(flags.factsInsert, {
          onNone: () => Input.keptField,
          onSome: Input.overriddenField,
        }),
      },
      required: true,
      schema: Domain.Paths1owner1editor1statePostRequestBodyContentApplication1jsonSchema,
    }).pipe(
      Effect.flatMap((merged) => Editor.state({ body: merged })),
      Effect.flatMap(Output.send(Editor.stateMeta, Negotiate.byDeclaration)),
    ),
).pipe(
  Command.provideEffectDiscard(Output.recordRun("RDX25")),
  Command.withDescription(
    "It writes CarriedIn, Dividends, IpoRequest, LastYearTax, RealizedOutside, Roth and Withheld. It takes no params.",
  ),
  Command.withShortDescription("A write"),
  Command.annotate(Describe.Binding, {
    constants: [
      {
        location: "header",
        pointer: "/paths/~1owner~1editor~1state/post/parameters/0",
        value: '"e302c3746bd2afb309ae32b77774471da1bc503057ece752d6c328390844db31"',
        wireName: "grizzle-wire",
      },
      {
        location: "body",
        pointer: "/paths/~1owner~1editor~1state/post/requestBody/content/application~1json",
        value: "{}",
        wireName: "/params",
      },
    ],
    operation: Editor.stateMeta,
    parameters: {
      "facts.insert": {
        location: "body",
        pointer:
          "/paths/~1owner~1editor~1state/post/requestBody/content/application~1json/schema/properties/facts/properties/insert",
        wireName: "/facts/insert",
      },
    },
  }),
  Command.annotate(Output.Help, {
    arguments: {},
    flags: { "facts.insert": "body /facts/insert" },
    sections: [
      [
        "REQUEST",
        "POST /owner/editor/state, body application/json (required), operationId editor.state",
      ],
      ["AUTH", "no authentication"],
      ["RESPONSES", "200 text/event-stream. Non-2xx exits 1 (401/403 exit 3)"],
      [
        "CONSTANTS",
        'header grizzle-wire = "e302c3746bd2afb309ae32b77774471da1bc503057ece752d6c328390844db31"; body /params = {}',
      ],
    ],
  }),
);

export const group = Command.make("editor").pipe(
  Command.withSubcommands([edit, edition, editions, facts, state]),
);
