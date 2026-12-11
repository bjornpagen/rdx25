import * as Read from "../runtime/read.ts";

export type ComponentsSchemasEditorEditOutcomePropertiesDataContentSchema = Read.TypeOf<
  typeof ComponentsSchemasEditorEditOutcomePropertiesDataContentSchema
>;

export const ComponentsSchemasEditorEditOutcomePropertiesDataContentSchema = Read.object(
  (object) => ({
    outcome: Read.member(
      object,
      "outcome",
      Read.oneOf([
        Read.object(
          (object) => ({
            _tag: Read.member(object, "_tag", Read.literal("accepted")),
            counts: Read.member(
              object,
              "counts",
              Read.object(
                (object) => ({
                  Alerts: Read.member(
                    object,
                    "Alerts",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Alias: Read.member(
                    object,
                    "Alias",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Candidate: Read.member(
                    object,
                    "Candidate",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Decision: Read.member(
                    object,
                    "Decision",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Depositary: Read.member(
                    object,
                    "Depositary",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Edition: Read.member(
                    object,
                    "Edition",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  HandIntensity: Read.member(
                    object,
                    "HandIntensity",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  HandShares: Read.member(
                    object,
                    "HandShares",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Identity: Read.member(
                    object,
                    "Identity",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  IndexRule: Read.member(
                    object,
                    "IndexRule",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Law: Read.member(
                    object,
                    "Law",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Listing: Read.member(
                    object,
                    "Listing",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Operations: Read.member(
                    object,
                    "Operations",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  RdConcept: Read.member(
                    object,
                    "RdConcept",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  RdOverride: Read.member(
                    object,
                    "RdOverride",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Recipient: Read.member(
                    object,
                    "Recipient",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Sender: Read.member(
                    object,
                    "Sender",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Trading: Read.member(
                    object,
                    "Trading",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                }),
                false,
              ),
            ),
            reads: Read.member(
              object,
              "reads",
              Read.object(() => ({}), false),
            ),
          }),
          false,
        ),
        SharedNobbqbx4akjnrmgfrgshari6kt6otj7ki26h3l52vruat6i5vuhq,
      ]),
    ),
  }),
  false,
);

export type ComponentsSchemasEditorEditionUpsertPropertiesDataContentSchema = Read.TypeOf<
  typeof ComponentsSchemasEditorEditionUpsertPropertiesDataContentSchema
>;

export const ComponentsSchemasEditorEditionUpsertPropertiesDataContentSchema = Read.object(
  (object) => ({
    after: Read.member(
      object,
      "after",
      Read.nullable(Read.allOf(Read.array(Read.anything), [Read.maxItems(0)])),
    ),
    row: Read.member(
      object,
      "row",
      Read.object(
        (object) => ({
          alerts: Read.member(
            object,
            "alerts",
            SharedBn4663dqs6r7rmj3krdjncmiakgd7xitx7qtwefhp3mxgflmwidq,
          ),
          aliases: Read.member(
            object,
            "aliases",
            Read.array(
              Read.object(
                (object) => ({
                  cik: Read.member(
                    object,
                    "cik",
                    SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                  ),
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  of: Read.member(
                    object,
                    "of",
                    SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                  ),
                }),
                false,
              ),
            ),
          ),
          candidates: Read.member(
            object,
            "candidates",
            Read.array(
              Read.object(
                (object) => ({
                  cik: Read.member(
                    object,
                    "cik",
                    SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                  ),
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  ticker: Read.member(
                    object,
                    "ticker",
                    SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                  ),
                }),
                false,
              ),
            ),
          ),
          decision: Read.member(
            object,
            "decision",
            Read.array(
              Read.object(
                (object) => ({
                  basisValue: Read.member(
                    object,
                    "basisValue",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  carryDiscount: Read.member(
                    object,
                    "carryDiscount",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  cliffFrom: Read.member(
                    object,
                    "cliffFrom",
                    SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                  ),
                  covarianceWindow: Read.member(
                    object,
                    "covarianceWindow",
                    SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                  ),
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  gainFlow: Read.member(
                    object,
                    "gainFlow",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  gamma: Read.member(
                    object,
                    "gamma",
                    SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
                  ),
                  kappa: Read.member(
                    object,
                    "kappa",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                }),
                false,
              ),
            ),
          ),
          depositaries: Read.member(
            object,
            "depositaries",
            Read.array(
              Read.object(
                (object) => ({
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  ordinaryPerReceipt: Read.member(
                    object,
                    "ordinaryPerReceipt",
                    SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
                  ),
                  reason: Read.member(
                    object,
                    "reason",
                    SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
                  ),
                  ticker: Read.member(
                    object,
                    "ticker",
                    SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                  ),
                }),
                false,
              ),
            ),
          ),
          handIntensities: Read.member(
            object,
            "handIntensities",
            Read.array(
              Read.object(
                (object) => ({
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  intensity: Read.member(
                    object,
                    "intensity",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  reason: Read.member(
                    object,
                    "reason",
                    SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
                  ),
                  ticker: Read.member(
                    object,
                    "ticker",
                    SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                  ),
                }),
                false,
              ),
            ),
          ),
          handShares: Read.member(
            object,
            "handShares",
            Read.array(
              Read.object(
                (object) => ({
                  asOf: Read.member(
                    object,
                    "asOf",
                    Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                  ),
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  reason: Read.member(
                    object,
                    "reason",
                    SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
                  ),
                  shares: Read.member(
                    object,
                    "shares",
                    SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                  ),
                  ticker: Read.member(
                    object,
                    "ticker",
                    SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                  ),
                }),
                false,
              ),
            ),
          ),
          identities: Read.member(
            object,
            "identities",
            Read.array(
              Read.object(
                (object) => ({
                  cik: Read.member(
                    object,
                    "cik",
                    SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                  ),
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  primaryTicker: Read.member(
                    object,
                    "primaryTicker",
                    SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                  ),
                }),
                false,
              ),
            ),
          ),
          indexRule: Read.member(
            object,
            "indexRule",
            Read.array(
              Read.object(
                (object) => ({
                  buffer: Read.member(
                    object,
                    "buffer",
                    SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                  ),
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  enter: Read.member(
                    object,
                    "enter",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  persist: Read.member(
                    object,
                    "persist",
                    SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                  ),
                  rankWindow: Read.member(
                    object,
                    "rankWindow",
                    SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                  ),
                  size: Read.member(
                    object,
                    "size",
                    SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                  ),
                  stay: Read.member(
                    object,
                    "stay",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                }),
                false,
              ),
            ),
          ),
          laws: Read.member(
            object,
            "laws",
            Read.array(
              Read.object(
                (object) => ({
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  longTermAfter: Read.member(
                    object,
                    "longTermAfter",
                    SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                  ),
                  longTermHigh: Read.member(
                    object,
                    "longTermHigh",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  longTermLow: Read.member(
                    object,
                    "longTermLow",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  longTermTop: Read.member(
                    object,
                    "longTermTop",
                    SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
                  ),
                  lossOffset: Read.member(
                    object,
                    "lossOffset",
                    SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
                  ),
                  niit: Read.member(
                    object,
                    "niit",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  ordinary: Read.member(
                    object,
                    "ordinary",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  ordinaryTaxable: Read.member(
                    object,
                    "ordinaryTaxable",
                    SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
                  ),
                  safeHarbor: Read.member(
                    object,
                    "safeHarbor",
                    SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
                  ),
                  year: Read.member(
                    object,
                    "year",
                    Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq,
                  ),
                }),
                false,
              ),
            ),
          ),
          listings: Read.member(
            object,
            "listings",
            Read.array(
              Read.object(
                (object) => ({
                  cik: Read.member(
                    object,
                    "cik",
                    SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                  ),
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  intensity: Read.member(
                    object,
                    "intensity",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  price: Read.member(
                    object,
                    "price",
                    SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
                  ),
                  shares: Read.member(
                    object,
                    "shares",
                    SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                  ),
                  ticker: Read.member(
                    object,
                    "ticker",
                    SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                  ),
                }),
                false,
              ),
            ),
          ),
          operations: Read.member(
            object,
            "operations",
            Read.array(
              Read.object(
                (object) => ({
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  maxMembershipChangesPerWeek: Read.member(
                    object,
                    "maxMembershipChangesPerWeek",
                    SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                  ),
                  maxSaleShare: Read.member(
                    object,
                    "maxSaleShare",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  maxSoldShare: Read.member(
                    object,
                    "maxSoldShare",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  maxSpread: Read.member(
                    object,
                    "maxSpread",
                    SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                  ),
                  quoteFreshnessSeconds: Read.member(
                    object,
                    "quoteFreshnessSeconds",
                    SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                  ),
                }),
                false,
              ),
            ),
          ),
          rdConcepts: Read.member(
            object,
            "rdConcepts",
            Read.array(
              Read.object(
                (object) => ({
                  cik: Read.member(
                    object,
                    "cik",
                    SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                  ),
                  concept: Read.member(
                    object,
                    "concept",
                    SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma,
                  ),
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                }),
                false,
              ),
            ),
          ),
          rdOverrides: Read.member(
            object,
            "rdOverrides",
            Read.array(
              Read.object(
                (object) => ({
                  cik: Read.member(
                    object,
                    "cik",
                    SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                  ),
                  concepts: Read.member(
                    object,
                    "concepts",
                    Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda,
                  ),
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  sentence: Read.member(
                    object,
                    "sentence",
                    SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
                  ),
                }),
                false,
              ),
            ),
          ),
          recipients: Read.member(
            object,
            "recipients",
            SharedR6ozbdam6ce2eorq3fezxw7daojybvqwrelazd2sd7jv4q2m72pa,
          ),
          sender: Read.member(
            object,
            "sender",
            Read.array(
              Read.object(
                (object) => ({
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  from: Read.member(
                    object,
                    "from",
                    Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq,
                  ),
                  recipients: Read.member(
                    object,
                    "recipients",
                    Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda,
                  ),
                }),
                false,
              ),
            ),
          ),
          trading: Read.member(
            object,
            "trading",
            SharedMdanitt7i25xr2uhxuatflhcphwz7hmten5fbqdel75cqq4lj6eq,
          ),
        }),
        false,
      ),
    ),
  }),
  false,
);

export type ComponentsSchemasEditorEditionsUpsertPropertiesDataContentSchema = Read.TypeOf<
  typeof ComponentsSchemasEditorEditionsUpsertPropertiesDataContentSchema
>;

export const ComponentsSchemasEditorEditionsUpsertPropertiesDataContentSchema = Read.object(
  (object) => ({
    after: Read.member(
      object,
      "after",
      Read.nullable(Read.allOf(Read.array(Read.anything), [Read.maxItems(0)])),
    ),
    row: Read.member(
      object,
      "row",
      Read.object(
        (object) => ({
          editions: Read.member(
            object,
            "editions",
            Read.array(
              Read.object(
                (object) => ({
                  edition: Read.member(
                    object,
                    "edition",
                    Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                  ),
                  from: Read.member(
                    object,
                    "from",
                    Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                  ),
                  made: Read.member(
                    object,
                    "made",
                    Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                  ),
                  note: Read.member(
                    object,
                    "note",
                    SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
                  ),
                }),
                false,
              ),
            ),
          ),
        }),
        false,
      ),
    ),
  }),
  false,
);

export type ComponentsSchemasEditorFactsUpsertPropertiesDataContentSchema = Read.TypeOf<
  typeof ComponentsSchemasEditorFactsUpsertPropertiesDataContentSchema
>;

export const ComponentsSchemasEditorFactsUpsertPropertiesDataContentSchema = Read.object(
  (object) => ({
    after: Read.member(
      object,
      "after",
      Read.nullable(Read.allOf(Read.array(Read.anything), [Read.maxItems(0)])),
    ),
    row: Read.member(
      object,
      "row",
      Read.object(
        (object) => ({
          carriedIn: Read.member(
            object,
            "carriedIn",
            Read.array(
              Read.object(
                (object) => ({
                  asOf: Read.member(
                    object,
                    "asOf",
                    Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                  ),
                  character: Read.member(object, "character", Read.enumeration(["short", "long"])),
                  dollars: Read.member(
                    object,
                    "dollars",
                    SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
                  ),
                  year: Read.member(
                    object,
                    "year",
                    Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq,
                  ),
                }),
                false,
              ),
            ),
          ),
          dividends: Read.member(
            object,
            "dividends",
            SharedIear7uqqvganl2lqo7n65uka7m6w7i4hwn3kd226kv3qgipqm5uq,
          ),
          ipoRequest: Read.member(
            object,
            "ipoRequest",
            Read.array(
              Read.object(
                (object) => ({
                  cik: Read.member(
                    object,
                    "cik",
                    SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                  ),
                  dollars: Read.member(
                    object,
                    "dollars",
                    SharedD5h63m32mbd6zzx4g5ntf4mejoenqb32gmr4asjupqxvlp4drbia,
                  ),
                  ipo: Read.member(
                    object,
                    "ipo",
                    Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                  ),
                  made: Read.member(
                    object,
                    "made",
                    Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                  ),
                  ticker: Read.member(
                    object,
                    "ticker",
                    SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                  ),
                }),
                false,
              ),
            ),
          ),
          lastYearTax: Read.member(
            object,
            "lastYearTax",
            SharedIear7uqqvganl2lqo7n65uka7m6w7i4hwn3kd226kv3qgipqm5uq,
          ),
          realizedOutside: Read.member(
            object,
            "realizedOutside",
            Read.array(
              Read.object(
                (object) => ({
                  asOf: Read.member(
                    object,
                    "asOf",
                    Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                  ),
                  character: Read.member(object, "character", Read.enumeration(["short", "long"])),
                  dollars: Read.member(
                    object,
                    "dollars",
                    SharedR5qx6i4hzqvglr3rnzfpacqdcj5a43jp5nglbm43g4dbrvhazrkq,
                  ),
                  year: Read.member(
                    object,
                    "year",
                    Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq,
                  ),
                }),
                false,
              ),
            ),
          ),
          roth: Read.member(
            object,
            "roth",
            SharedYl5dgru3lhhglwkuwer2isybug3kp4ahm47xdr4taooqfsvx76kq,
          ),
          withheld: Read.member(
            object,
            "withheld",
            SharedIear7uqqvganl2lqo7n65uka7m6w7i4hwn3kd226kv3qgipqm5uq,
          ),
        }),
        false,
      ),
    ),
  }),
  false,
);

export type ComponentsSchemasEditorStateOutcomePropertiesDataContentSchema = Read.TypeOf<
  typeof ComponentsSchemasEditorStateOutcomePropertiesDataContentSchema
>;

export const ComponentsSchemasEditorStateOutcomePropertiesDataContentSchema = Read.object(
  (object) => ({
    outcome: Read.member(
      object,
      "outcome",
      Read.oneOf([
        Read.object(
          (object) => ({
            _tag: Read.member(object, "_tag", Read.literal("accepted")),
            counts: Read.member(
              object,
              "counts",
              Read.object(
                (object) => ({
                  CarriedIn: Read.member(
                    object,
                    "CarriedIn",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Dividends: Read.member(
                    object,
                    "Dividends",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  IpoRequest: Read.member(
                    object,
                    "IpoRequest",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  LastYearTax: Read.member(
                    object,
                    "LastYearTax",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  RealizedOutside: Read.member(
                    object,
                    "RealizedOutside",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Roth: Read.member(
                    object,
                    "Roth",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                  Withheld: Read.member(
                    object,
                    "Withheld",
                    SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q,
                  ),
                }),
                false,
              ),
            ),
            reads: Read.member(
              object,
              "reads",
              Read.object(() => ({}), false),
            ),
          }),
          false,
        ),
        SharedNobbqbx4akjnrmgfrgshari6kt6otj7ki26h3l52vruat6i5vuhq,
      ]),
    ),
  }),
  false,
);

export type ComponentsSchemasShared5wzghf64umnlckjvunwddfoo3proqe376zpyzpct2xovbucjov6qPropertiesDataContentSchema =
  Read.TypeOf<
    typeof ComponentsSchemasShared5wzghf64umnlckjvunwddfoo3proqe376zpyzpct2xovbucjov6qPropertiesDataContentSchema
  >;

export const ComponentsSchemasShared5wzghf64umnlckjvunwddfoo3proqe376zpyzpct2xovbucjov6qPropertiesDataContentSchema =
  Read.object(
    (object) => ({
      error: Read.member(
        object,
        "error",
        Read.oneOf([
          SharedWycryyddna4jnnk4yxvszpbksrtngz6a63qtbgegzmp5nxlr4xwq,
          SharedVhy34fdrkxxfe7li6sxbv7puxznqooskywoivgecdau2hfncwmna,
          SharedE2cuntds4jfuy77l4mmtehwqfy5jlqltohdf5bcugmspxzzs6xua,
          Shared2zojiosd2klukdmc2773p4bqpt5sfrtc2md6wgbdvcy5op6tzgva,
          SharedD7f5kzoyl77oqd73upny4bdmtlehjzme27kyth4rzrocwvz574aa,
          Read.object(
            (object) => ({
              _tag: Read.member(object, "_tag", Read.literal("outsideWorld")),
              message: Read.member(object, "message", Read.string),
              relation: Read.member(object, "relation", Read.string),
              retry: Read.member(object, "retry", Read.literal("never")),
            }),
            false,
          ),
          Read.object(
            (object) => ({
              _tag: Read.member(object, "_tag", Read.literal("transient")),
              message: Read.member(object, "message", Read.string),
              reason: Read.member(
                object,
                "reason",
                Read.oneOf([
                  Read.object(
                    (object) => ({ _tag: Read.member(object, "_tag", Read.literal("Deadlock")) }),
                    false,
                  ),
                  Read.object(
                    (object) => ({
                      _tag: Read.member(object, "_tag", Read.literal("LockTableFull")),
                    }),
                    false,
                  ),
                  Read.object(
                    (object) => ({
                      _tag: Read.member(object, "_tag", Read.literal("LookupMoved")),
                      relation: Read.member(object, "relation", Read.string),
                    }),
                    false,
                  ),
                  Read.object(
                    (object) => ({
                      _tag: Read.member(object, "_tag", Read.literal("PutTargetConflict")),
                      relation: Read.member(object, "relation", Read.string),
                    }),
                    false,
                  ),
                  Read.object(
                    (object) => ({
                      _tag: Read.member(object, "_tag", Read.literal("UnseenOccupant")),
                      constraint: Read.member(object, "constraint", Read.string),
                      relation: Read.member(object, "relation", Read.string),
                    }),
                    false,
                  ),
                ]),
              ),
              retry: Read.member(object, "retry", Read.literal("safe")),
            }),
            false,
          ),
          SharedPwg5hrjtrrrbm4uvumlrz4uit3x5sqsthdyiabgy3j2nl52rie2a,
          SharedHuqyxyc5rrabyxkqven6daixhat444e2qv7rre325g4cefgommsq,
          SharedD2fveznstw2ynri2tr7ojhncaxjsdaqy3c4fc5kwennkpstcaaqq,
          SharedQbnov3mjni7sr32w73r4q7ponozzm5zq5rpftkbzo5iqpcc2qqka,
          Read.object(
            (object) => ({
              _tag: Read.member(object, "_tag", Read.literal("commitUnknown")),
              message: Read.member(object, "message", Read.string),
              retry: Read.member(object, "retry", Read.literal("never")),
            }),
            false,
          ),
          SharedA3up4foocckkiha5arwcywfmigyocrc4nhgdvs4zjpc6labba7ha,
        ]),
      ),
    }),
    false,
  );

export type ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema =
  Read.TypeOf<
    typeof ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema
  >;

export const ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema =
  Read.object(() => ({}), false);

export type ComponentsSchemasSharedS6omudvelxrlwu7ri3zae6cyikrbd6c45wbo6z53idisv6icrbtaPropertiesDataContentSchema =
  Read.TypeOf<
    typeof ComponentsSchemasSharedS6omudvelxrlwu7ri3zae6cyikrbd6c45wbo6z53idisv6icrbtaPropertiesDataContentSchema
  >;

export const ComponentsSchemasSharedS6omudvelxrlwu7ri3zae6cyikrbd6c45wbo6z53idisv6icrbtaPropertiesDataContentSchema =
  Read.object((object) => ({ key: Read.member(object, "key", Read.anything) }), false);

export type ComponentsSchemasSharedTknn5wvtlte6ojvbvnrjtinicivmxgdgvvcme5zuk34vqzibzqraPropertiesDataContentSchema =
  Read.TypeOf<
    typeof ComponentsSchemasSharedTknn5wvtlte6ojvbvnrjtinicivmxgdgvvcme5zuk34vqzibzqraPropertiesDataContentSchema
  >;

export const ComponentsSchemasSharedTknn5wvtlte6ojvbvnrjtinicivmxgdgvvcme5zuk34vqzibzqraPropertiesDataContentSchema =
  Read.object(
    (object) => ({
      error: Read.member(
        object,
        "error",
        Read.oneOf([
          SharedWycryyddna4jnnk4yxvszpbksrtngz6a63qtbgegzmp5nxlr4xwq,
          SharedVhy34fdrkxxfe7li6sxbv7puxznqooskywoivgecdau2hfncwmna,
          SharedE2cuntds4jfuy77l4mmtehwqfy5jlqltohdf5bcugmspxzzs6xua,
          Shared2zojiosd2klukdmc2773p4bqpt5sfrtc2md6wgbdvcy5op6tzgva,
          SharedD7f5kzoyl77oqd73upny4bdmtlehjzme27kyth4rzrocwvz574aa,
          SharedPwg5hrjtrrrbm4uvumlrz4uit3x5sqsthdyiabgy3j2nl52rie2a,
          SharedHuqyxyc5rrabyxkqven6daixhat444e2qv7rre325g4cefgommsq,
          SharedD2fveznstw2ynri2tr7ojhncaxjsdaqy3c4fc5kwennkpstcaaqq,
          SharedQbnov3mjni7sr32w73r4q7ponozzm5zq5rpftkbzo5iqpcc2qqka,
          SharedA3up4foocckkiha5arwcywfmigyocrc4nhgdvs4zjpc6labba7ha,
        ]),
      ),
    }),
    false,
  );

export type Paths1owner1editor1editPostParameters0Schema = Read.TypeOf<
  typeof Paths1owner1editor1editPostParameters0Schema
>;

export const Paths1owner1editor1editPostParameters0Schema = Read.literal(
  "a405577d2850c8dfc9b38314a167664a017d39ed6740a30ed7413bf17f1bc87a",
);

export type Paths1owner1editor1editPostRequestBodyContentApplication1jsonSchema = Read.TypeOf<
  typeof Paths1owner1editor1editPostRequestBodyContentApplication1jsonSchema
>;

export const Paths1owner1editor1editPostRequestBodyContentApplication1jsonSchema = Read.object(
  (object) => ({
    facts: Read.member(
      object,
      "facts",
      Read.object(
        (object) => ({
          insert: Read.member(
            object,
            "insert",
            Read.object(
              (object) => ({
                Alerts: Read.member(
                  object,
                  "Alerts",
                  SharedBn4663dqs6r7rmj3krdjncmiakgd7xitx7qtwefhp3mxgflmwidq,
                ),
                Alias: Read.member(
                  object,
                  "Alias",
                  Read.array(
                    Read.object(
                      (object) => ({
                        cik: Read.member(
                          object,
                          "cik",
                          SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                        ),
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        of: Read.member(
                          object,
                          "of",
                          SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Candidate: Read.member(
                  object,
                  "Candidate",
                  Read.array(
                    Read.object(
                      (object) => ({
                        cik: Read.member(
                          object,
                          "cik",
                          SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                        ),
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        ticker: Read.member(
                          object,
                          "ticker",
                          SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Decision: Read.member(
                  object,
                  "Decision",
                  Read.array(
                    Read.object(
                      (object) => ({
                        basisValue: Read.member(
                          object,
                          "basisValue",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        carryDiscount: Read.member(
                          object,
                          "carryDiscount",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        cliffFrom: Read.member(
                          object,
                          "cliffFrom",
                          SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                        ),
                        covarianceWindow: Read.member(
                          object,
                          "covarianceWindow",
                          SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                        ),
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        gainFlow: Read.member(
                          object,
                          "gainFlow",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        gamma: Read.member(
                          object,
                          "gamma",
                          SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
                        ),
                        kappa: Read.member(
                          object,
                          "kappa",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Depositary: Read.member(
                  object,
                  "Depositary",
                  Read.array(
                    Read.object(
                      (object) => ({
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        ordinaryPerReceipt: Read.member(
                          object,
                          "ordinaryPerReceipt",
                          SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
                        ),
                        reason: Read.member(
                          object,
                          "reason",
                          SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
                        ),
                        ticker: Read.member(
                          object,
                          "ticker",
                          SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Edition: Read.member(
                  object,
                  "Edition",
                  Read.array(
                    Read.object(
                      (object) => ({
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        from: Read.member(
                          object,
                          "from",
                          Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                        ),
                        made: Read.member(
                          object,
                          "made",
                          Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                        ),
                        note: Read.member(
                          object,
                          "note",
                          SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                HandIntensity: Read.member(
                  object,
                  "HandIntensity",
                  Read.array(
                    Read.object(
                      (object) => ({
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        intensity: Read.member(
                          object,
                          "intensity",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        reason: Read.member(
                          object,
                          "reason",
                          SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
                        ),
                        ticker: Read.member(
                          object,
                          "ticker",
                          SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                HandShares: Read.member(
                  object,
                  "HandShares",
                  Read.array(
                    Read.object(
                      (object) => ({
                        asOf: Read.member(
                          object,
                          "asOf",
                          Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                        ),
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        reason: Read.member(
                          object,
                          "reason",
                          SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
                        ),
                        shares: Read.member(
                          object,
                          "shares",
                          SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                        ),
                        ticker: Read.member(
                          object,
                          "ticker",
                          SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Identity: Read.member(
                  object,
                  "Identity",
                  Read.array(
                    Read.object(
                      (object) => ({
                        cik: Read.member(
                          object,
                          "cik",
                          SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                        ),
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        primaryTicker: Read.member(
                          object,
                          "primaryTicker",
                          SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                IndexRule: Read.member(
                  object,
                  "IndexRule",
                  Read.array(
                    Read.object(
                      (object) => ({
                        buffer: Read.member(
                          object,
                          "buffer",
                          SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                        ),
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        enter: Read.member(
                          object,
                          "enter",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        persist: Read.member(
                          object,
                          "persist",
                          SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                        ),
                        rankWindow: Read.member(
                          object,
                          "rankWindow",
                          SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                        ),
                        size: Read.member(
                          object,
                          "size",
                          SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                        ),
                        stay: Read.member(
                          object,
                          "stay",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Law: Read.member(
                  object,
                  "Law",
                  Read.array(
                    Read.object(
                      (object) => ({
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        longTermAfter: Read.member(
                          object,
                          "longTermAfter",
                          SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                        ),
                        longTermHigh: Read.member(
                          object,
                          "longTermHigh",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        longTermLow: Read.member(
                          object,
                          "longTermLow",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        longTermTop: Read.member(
                          object,
                          "longTermTop",
                          SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
                        ),
                        lossOffset: Read.member(
                          object,
                          "lossOffset",
                          SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
                        ),
                        niit: Read.member(
                          object,
                          "niit",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        ordinary: Read.member(
                          object,
                          "ordinary",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        ordinaryTaxable: Read.member(
                          object,
                          "ordinaryTaxable",
                          SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
                        ),
                        safeHarbor: Read.member(
                          object,
                          "safeHarbor",
                          SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
                        ),
                        year: Read.member(
                          object,
                          "year",
                          Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Listing: Read.member(
                  object,
                  "Listing",
                  Read.array(
                    Read.object(
                      (object) => ({
                        cik: Read.member(
                          object,
                          "cik",
                          SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                        ),
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        intensity: Read.member(
                          object,
                          "intensity",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        price: Read.member(
                          object,
                          "price",
                          SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
                        ),
                        shares: Read.member(
                          object,
                          "shares",
                          SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                        ),
                        ticker: Read.member(
                          object,
                          "ticker",
                          SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Operations: Read.member(
                  object,
                  "Operations",
                  Read.array(
                    Read.object(
                      (object) => ({
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        maxMembershipChangesPerWeek: Read.member(
                          object,
                          "maxMembershipChangesPerWeek",
                          SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                        ),
                        maxSaleShare: Read.member(
                          object,
                          "maxSaleShare",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        maxSoldShare: Read.member(
                          object,
                          "maxSoldShare",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        maxSpread: Read.member(
                          object,
                          "maxSpread",
                          SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
                        ),
                        quoteFreshnessSeconds: Read.member(
                          object,
                          "quoteFreshnessSeconds",
                          SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                RdConcept: Read.member(
                  object,
                  "RdConcept",
                  Read.array(
                    Read.object(
                      (object) => ({
                        cik: Read.member(
                          object,
                          "cik",
                          SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                        ),
                        concept: Read.member(
                          object,
                          "concept",
                          SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma,
                        ),
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                RdOverride: Read.member(
                  object,
                  "RdOverride",
                  Read.array(
                    Read.object(
                      (object) => ({
                        cik: Read.member(
                          object,
                          "cik",
                          SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                        ),
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        sentence: Read.member(
                          object,
                          "sentence",
                          SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Recipient: Read.member(
                  object,
                  "Recipient",
                  SharedR6ozbdam6ce2eorq3fezxw7daojybvqwrelazd2sd7jv4q2m72pa,
                ),
                Sender: Read.member(
                  object,
                  "Sender",
                  Read.array(
                    Read.object(
                      (object) => ({
                        edition: Read.member(
                          object,
                          "edition",
                          Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
                        ),
                        from: Read.member(
                          object,
                          "from",
                          Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Trading: Read.member(
                  object,
                  "Trading",
                  SharedMdanitt7i25xr2uhxuatflhcphwz7hmten5fbqdel75cqq4lj6eq,
                ),
              }),
              false,
            ),
          ),
        }),
        false,
      ),
    ),
    params: Read.member(
      object,
      "params",
      Read.object(() => ({}), false),
    ),
  }),
  false,
);

export type Paths1owner1editor1editionPostParameters0Schema = Read.TypeOf<
  typeof Paths1owner1editor1editionPostParameters0Schema
>;

export const Paths1owner1editor1editionPostParameters0Schema = Read.literal(
  "d6858810cc3b6dbf02b154192e7c5a64e24d32efdb8da221ad5f14e6245586cc",
);

export type Paths1owner1editor1editionPostRequestBodyContentApplication1jsonSchema = Read.TypeOf<
  typeof Paths1owner1editor1editionPostRequestBodyContentApplication1jsonSchema
>;

export const Paths1owner1editor1editionPostRequestBodyContentApplication1jsonSchema = Read.object(
  (object) => ({
    facts: Read.member(
      object,
      "facts",
      Read.object(() => ({}), false),
    ),
    params: Read.member(
      object,
      "params",
      Read.object(
        (object) => ({
          "alerts.edition": Read.member(
            object,
            "alerts.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "aliases.edition": Read.member(
            object,
            "aliases.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "candidates.edition": Read.member(
            object,
            "candidates.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "decision.edition": Read.member(
            object,
            "decision.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "depositaries.edition": Read.member(
            object,
            "depositaries.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "handIntensities.edition": Read.member(
            object,
            "handIntensities.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "handShares.edition": Read.member(
            object,
            "handShares.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "identities.edition": Read.member(
            object,
            "identities.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "indexRule.edition": Read.member(
            object,
            "indexRule.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "laws.edition": Read.member(
            object,
            "laws.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "listings.edition": Read.member(
            object,
            "listings.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "operations.edition": Read.member(
            object,
            "operations.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "rdConcepts.edition": Read.member(
            object,
            "rdConcepts.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "rdOverrides.edition": Read.member(
            object,
            "rdOverrides.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "recipients.edition": Read.member(
            object,
            "recipients.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "sender.edition": Read.member(
            object,
            "sender.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
          "trading.edition": Read.member(
            object,
            "trading.edition",
            Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
          ),
        }),
        false,
      ),
    ),
  }),
  false,
);

export type Paths1owner1editor1editionsPostParameters0Schema = Read.TypeOf<
  typeof Paths1owner1editor1editionsPostParameters0Schema
>;

export const Paths1owner1editor1editionsPostParameters0Schema = Read.literal(
  "94e6fb1add43aefdad57f9a24f7e200dbd1a9610b9c2183d421ac28bb348c77b",
);

export type Paths1owner1editor1factsPostParameters0Schema = Read.TypeOf<
  typeof Paths1owner1editor1factsPostParameters0Schema
>;

export const Paths1owner1editor1factsPostParameters0Schema = Read.literal(
  "efbb7549e5fb19e0a34368d816c1b4c75070ab8af2957805593af677d7e86c80",
);

export type Paths1owner1editor1statePostParameters0Schema = Read.TypeOf<
  typeof Paths1owner1editor1statePostParameters0Schema
>;

export const Paths1owner1editor1statePostParameters0Schema = Read.literal(
  "e302c3746bd2afb309ae32b77774471da1bc503057ece752d6c328390844db31",
);

export type Paths1owner1editor1statePostRequestBodyContentApplication1jsonSchema = Read.TypeOf<
  typeof Paths1owner1editor1statePostRequestBodyContentApplication1jsonSchema
>;

export const Paths1owner1editor1statePostRequestBodyContentApplication1jsonSchema = Read.object(
  (object) => ({
    facts: Read.member(
      object,
      "facts",
      Read.object(
        (object) => ({
          insert: Read.member(
            object,
            "insert",
            Read.object(
              (object) => ({
                CarriedIn: Read.member(
                  object,
                  "CarriedIn",
                  Read.array(
                    Read.object(
                      (object) => ({
                        asOf: Read.member(
                          object,
                          "asOf",
                          Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                        ),
                        character: Read.member(
                          object,
                          "character",
                          Read.enumeration(["short", "long"]),
                        ),
                        dollars: Read.member(
                          object,
                          "dollars",
                          SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
                        ),
                        year: Read.member(
                          object,
                          "year",
                          Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Dividends: Read.member(
                  object,
                  "Dividends",
                  SharedUxo63cwv2uoaby5axs435pbsq53ldo3fuokkhfj63wcnmhd6g3za,
                ),
                IpoRequest: Read.member(
                  object,
                  "IpoRequest",
                  Read.array(
                    Read.object(
                      (object) => ({
                        cik: Read.member(
                          object,
                          "cik",
                          SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
                        ),
                        dollars: Read.member(
                          object,
                          "dollars",
                          SharedD5h63m32mbd6zzx4g5ntf4mejoenqb32gmr4asjupqxvlp4drbia,
                        ),
                        ipo: Read.member(
                          object,
                          "ipo",
                          Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                        ),
                        made: Read.member(
                          object,
                          "made",
                          Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                        ),
                        ticker: Read.member(
                          object,
                          "ticker",
                          SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                LastYearTax: Read.member(
                  object,
                  "LastYearTax",
                  SharedUxo63cwv2uoaby5axs435pbsq53ldo3fuokkhfj63wcnmhd6g3za,
                ),
                RealizedOutside: Read.member(
                  object,
                  "RealizedOutside",
                  Read.array(
                    Read.object(
                      (object) => ({
                        asOf: Read.member(
                          object,
                          "asOf",
                          Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
                        ),
                        character: Read.member(
                          object,
                          "character",
                          Read.enumeration(["short", "long"]),
                        ),
                        dollars: Read.member(
                          object,
                          "dollars",
                          SharedR5qx6i4hzqvglr3rnzfpacqdcj5a43jp5nglbm43g4dbrvhazrkq,
                        ),
                        year: Read.member(
                          object,
                          "year",
                          Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq,
                        ),
                      }),
                      false,
                    ),
                  ),
                ),
                Roth: Read.member(
                  object,
                  "Roth",
                  SharedYl5dgru3lhhglwkuwer2isybug3kp4ahm47xdr4taooqfsvx76kq,
                ),
                Withheld: Read.member(
                  object,
                  "Withheld",
                  SharedUxo63cwv2uoaby5axs435pbsq53ldo3fuokkhfj63wcnmhd6g3za,
                ),
              }),
              false,
            ),
          ),
        }),
        false,
      ),
    ),
    params: Read.member(
      object,
      "params",
      Read.object(() => ({}), false),
    ),
  }),
  false,
);

export type Shared2zojiosd2klukdmc2773p4bqpt5sfrtc2md6wgbdvcy5op6tzgva = Read.TypeOf<
  typeof Shared2zojiosd2klukdmc2773p4bqpt5sfrtc2md6wgbdvcy5op6tzgva
>;

export const Shared2zojiosd2klukdmc2773p4bqpt5sfrtc2md6wgbdvcy5op6tzgva = Read.object(
  (object) => ({
    _tag: Read.member(object, "_tag", Read.literal("tokenRefused")),
    message: Read.member(object, "message", Read.string),
    retry: Read.member(object, "retry", Read.literal("never")),
  }),
  false,
);

export type Shared4dwr5u3u7z4udgibxkhibob7vu7dwrsc7zaqd2ikln2vymr6mola = Read.TypeOf<
  typeof Shared4dwr5u3u7z4udgibxkhibob7vu7dwrsc7zaqd2ikln2vymr6mola
>;

export const Shared4dwr5u3u7z4udgibxkhibob7vu7dwrsc7zaqd2ikln2vymr6mola = Read.object(
  (object) => ({
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    slippageCeiling: Read.optionalMember(
      object,
      "slippageCeiling",
      SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
    ),
  }),
  false,
);

export type Shared53olzkdq3hfbl2gtzt35bjazxqwoiixlahaho2vabzg4gnoyo23a = Read.TypeOf<
  typeof Shared53olzkdq3hfbl2gtzt35bjazxqwoiixlahaho2vabzg4gnoyo23a
>;

export const Shared53olzkdq3hfbl2gtzt35bjazxqwoiixlahaho2vabzg4gnoyo23a = Read.object(
  (object) => ({
    basisValue: Read.optionalMember(
      object,
      "basisValue",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    carryDiscount: Read.optionalMember(
      object,
      "carryDiscount",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    cliffFrom: Read.optionalMember(
      object,
      "cliffFrom",
      SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
    ),
    covarianceWindow: Read.optionalMember(
      object,
      "covarianceWindow",
      SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
    ),
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    gainFlow: Read.optionalMember(
      object,
      "gainFlow",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    gamma: Read.optionalMember(
      object,
      "gamma",
      SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
    ),
    kappa: Read.optionalMember(
      object,
      "kappa",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
  }),
  false,
);

export type Shared53sxw2xo5qnintvwkp4oayai3fss26ecyvnalym44ywp45kj3y2q = Read.TypeOf<
  typeof Shared53sxw2xo5qnintvwkp4oayai3fss26ecyvnalym44ywp45kj3y2q
>;

export const Shared53sxw2xo5qnintvwkp4oayai3fss26ecyvnalym44ywp45kj3y2q = Read.object(
  (object) => ({
    buffer: Read.optionalMember(
      object,
      "buffer",
      SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
    ),
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    enter: Read.optionalMember(
      object,
      "enter",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    persist: Read.optionalMember(
      object,
      "persist",
      SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
    ),
    rankWindow: Read.optionalMember(
      object,
      "rankWindow",
      SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
    ),
    size: Read.optionalMember(
      object,
      "size",
      SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
    ),
    stay: Read.optionalMember(
      object,
      "stay",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
  }),
  false,
);

export type Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq = Read.TypeOf<
  typeof Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq
>;

export const Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq = Read.allOf(Read.integer, [
  Read.maximum(2147483647),
  Read.minimum(-2147483648),
]);

export type Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa = Read.TypeOf<
  typeof Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
>;

export const Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa = Read.string;

export type Shared67i5qu6kiq3pfrehosmebzm46ma43nap76em4y3liapuw3uw6wlq = Read.TypeOf<
  typeof Shared67i5qu6kiq3pfrehosmebzm46ma43nap76em4y3liapuw3uw6wlq
>;

export const Shared67i5qu6kiq3pfrehosmebzm46ma43nap76em4y3liapuw3uw6wlq = Read.object(
  (object) => ({
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    ordinaryPerReceipt: Read.optionalMember(
      object,
      "ordinaryPerReceipt",
      SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
    ),
    reason: Read.optionalMember(
      object,
      "reason",
      SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
    ),
    ticker: Read.optionalMember(
      object,
      "ticker",
      SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
    ),
  }),
  false,
);

export type Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda = Read.TypeOf<
  typeof Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
>;

export const Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda = Read.string;

export type Shared6dvffrk67sfgvi7pzqiw7blyhgo77ig2c3gmdjdbpna2fzeceuiq = Read.TypeOf<
  typeof Shared6dvffrk67sfgvi7pzqiw7blyhgo77ig2c3gmdjdbpna2fzeceuiq
>;

export const Shared6dvffrk67sfgvi7pzqiw7blyhgo77ig2c3gmdjdbpna2fzeceuiq = Read.object(
  (object) => ({
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    longTermAfter: Read.optionalMember(
      object,
      "longTermAfter",
      SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
    ),
    longTermHigh: Read.optionalMember(
      object,
      "longTermHigh",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    longTermLow: Read.optionalMember(
      object,
      "longTermLow",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    longTermTop: Read.optionalMember(
      object,
      "longTermTop",
      SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
    ),
    lossOffset: Read.optionalMember(
      object,
      "lossOffset",
      SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
    ),
    niit: Read.optionalMember(
      object,
      "niit",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    ordinary: Read.optionalMember(
      object,
      "ordinary",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    ordinaryTaxable: Read.optionalMember(
      object,
      "ordinaryTaxable",
      SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
    ),
    safeHarbor: Read.optionalMember(
      object,
      "safeHarbor",
      SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
    ),
    year: Read.optionalMember(
      object,
      "year",
      Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq,
    ),
  }),
  false,
);

export type Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq = Read.TypeOf<
  typeof Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq
>;

export const Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq = Read.allOf(Read.string, [
  Read.maxLength(320),
]);

export type Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a = Read.TypeOf<
  typeof Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a
>;

export const Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a = Read.string;

export type SharedA3up4foocckkiha5arwcywfmigyocrc4nhgdvs4zjpc6labba7ha = Read.TypeOf<
  typeof SharedA3up4foocckkiha5arwcywfmigyocrc4nhgdvs4zjpc6labba7ha
>;

export const SharedA3up4foocckkiha5arwcywfmigyocrc4nhgdvs4zjpc6labba7ha = Read.object(
  (object) => ({
    _tag: Read.member(object, "_tag", Read.literal("failed")),
    message: Read.member(object, "message", Read.string),
    retry: Read.member(object, "retry", Read.literal("never")),
  }),
  false,
);

export type SharedA3zpejv7yfes5v3xfsdjh3rtv32ylx7q6otnvaapwzvjibo5cqxa = Read.TypeOf<
  typeof SharedA3zpejv7yfes5v3xfsdjh3rtv32ylx7q6otnvaapwzvjibo5cqxa
>;

export const SharedA3zpejv7yfes5v3xfsdjh3rtv32ylx7q6otnvaapwzvjibo5cqxa = Read.object(
  (object) => ({
    asOf: Read.optionalMember(
      object,
      "asOf",
      Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
    ),
    character: Read.optionalMember(object, "character", Read.enumeration(["short", "long"])),
    dollars: Read.optionalMember(
      object,
      "dollars",
      SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
    ),
    year: Read.optionalMember(
      object,
      "year",
      Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq,
    ),
  }),
  false,
);

export type SharedAvszflmzuctja72fhwugn75sqctgmoycmejgxqgccu3we6lquqsa = Read.TypeOf<
  typeof SharedAvszflmzuctja72fhwugn75sqctgmoycmejgxqgccu3we6lquqsa
>;

export const SharedAvszflmzuctja72fhwugn75sqctgmoycmejgxqgccu3we6lquqsa = Read.object(
  (object) => ({
    asOf: Read.optionalMember(object, "asOf", Read.enumeration(["clock", "place", "call"])),
    character: Read.optionalMember(
      object,
      "character",
      Read.enumeration(["clock", "place", "call"]),
    ),
    dollars: Read.optionalMember(object, "dollars", Read.enumeration(["clock", "place", "call"])),
    year: Read.optionalMember(object, "year", Read.enumeration(["clock", "place", "call"])),
  }),
  false,
);

export type SharedBn4663dqs6r7rmj3krdjncmiakgd7xitx7qtwefhp3mxgflmwidq = Read.TypeOf<
  typeof SharedBn4663dqs6r7rmj3krdjncmiakgd7xitx7qtwefhp3mxgflmwidq
>;

export const SharedBn4663dqs6r7rmj3krdjncmiakgd7xitx7qtwefhp3mxgflmwidq = Read.array(
  Read.object(
    (object) => ({
      edition: Read.member(
        object,
        "edition",
        Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
      ),
      slippageCeiling: Read.member(
        object,
        "slippageCeiling",
        SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
      ),
    }),
    false,
  ),
);

export type SharedD2fveznstw2ynri2tr7ojhncaxjsdaqy3c4fc5kwennkpstcaaqq = Read.TypeOf<
  typeof SharedD2fveznstw2ynri2tr7ojhncaxjsdaqy3c4fc5kwennkpstcaaqq
>;

export const SharedD2fveznstw2ynri2tr7ojhncaxjsdaqy3c4fc5kwennkpstcaaqq = Read.object(
  (object) => ({
    _tag: Read.member(object, "_tag", Read.literal("transport")),
    message: Read.member(object, "message", Read.string),
    retry: Read.member(object, "retry", Read.literal("safe")),
  }),
  false,
);

export type SharedD5h63m32mbd6zzx4g5ntf4mejoenqb32gmr4asjupqxvlp4drbia = Read.TypeOf<
  typeof SharedD5h63m32mbd6zzx4g5ntf4mejoenqb32gmr4asjupqxvlp4drbia
>;

export const SharedD5h63m32mbd6zzx4g5ntf4mejoenqb32gmr4asjupqxvlp4drbia = Read.string;

export type SharedD7f5kzoyl77oqd73upny4bdmtlehjzme27kyth4rzrocwvz574aa = Read.TypeOf<
  typeof SharedD7f5kzoyl77oqd73upny4bdmtlehjzme27kyth4rzrocwvz574aa
>;

export const SharedD7f5kzoyl77oqd73upny4bdmtlehjzme27kyth4rzrocwvz574aa = Read.object(
  (object) => ({
    _tag: Read.member(object, "_tag", Read.literal("refused")),
    message: Read.member(object, "message", Read.string),
    refused: Read.member(
      object,
      "refused",
      Read.object(
        (object) => ({
          kind: Read.member(
            object,
            "kind",
            Read.enumeration(["every", "first", "some", "above", "missing"]),
          ),
          laws: Read.optionalMember(
            object,
            "laws",
            Read.allOf(
              Read.array(
                Read.object(
                  (object) => ({
                    by: Read.member(object, "by", Read.members),
                    id: Read.member(object, "id", Read.string),
                    law: Read.member(object, "law", Read.members),
                  }),
                  false,
                ),
              ),
              [Read.minItems(1)],
            ),
          ),
          own: Read.optionalMember(object, "own", Read.enumeration(["every", "none", "unjudged"])),
        }),
        false,
      ),
    ),
    retry: Read.member(object, "retry", Read.literal("never")),
    witness: Read.member(
      object,
      "witness",
      Read.oneOf([
        Read.object(
          (object) => ({ kind: Read.member(object, "kind", Read.literal("unreported")) }),
          false,
        ),
        Read.object(
          (object) => ({ kind: Read.member(object, "kind", Read.literal("unreproduced")) }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Alerts")),
            values: Read.member(
              object,
              "values",
              Shared4dwr5u3u7z4udgibxkhibob7vu7dwrsc7zaqd2ikln2vymr6mola,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Alias")),
            values: Read.member(
              object,
              "values",
              SharedVgn54jyn4ydkfe2dlbxyr4s3yh4vukitxd74khfqt6iywra6ru4q,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Candidate")),
            values: Read.member(
              object,
              "values",
              SharedEmvvn2rlwj2oew3h5dcwkeqt7tsaiv7e6bzixomdnaznij4jwo4a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("CarriedIn")),
            values: Read.member(
              object,
              "values",
              SharedA3zpejv7yfes5v3xfsdjh3rtv32ylx7q6otnvaapwzvjibo5cqxa,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Decision")),
            values: Read.member(
              object,
              "values",
              Shared53olzkdq3hfbl2gtzt35bjazxqwoiixlahaho2vabzg4gnoyo23a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Depositary")),
            values: Read.member(
              object,
              "values",
              Shared67i5qu6kiq3pfrehosmebzm46ma43nap76em4y3liapuw3uw6wlq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Dividends")),
            values: Read.member(
              object,
              "values",
              SharedPmdoymfq5fdomcsfdfloofkge6p3e63alcqdz5cvlcwxrtlaxg4a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Edition")),
            values: Read.member(
              object,
              "values",
              SharedWm6mosr5dhxjneiwo4s23unbx46zxv6fr4v4u3ctfqdxucf6wk7a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("HandIntensity")),
            values: Read.member(
              object,
              "values",
              SharedSiu2kezv3fzmro2ghoek6o67xtynaxmmqq3lqdsokxoc6o3oz5cq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("HandShares")),
            values: Read.member(
              object,
              "values",
              SharedHxuudfpadrxkvv77e76hvil3tirzqmvkjjo4jguuhd4sfuryyn6a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Identity")),
            values: Read.member(
              object,
              "values",
              SharedOhrjqquf2wjdqyfbfnhx4pwp4bs5etnzqp3b3wxnbcgziq32twsa,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("IndexRule")),
            values: Read.member(
              object,
              "values",
              Shared53sxw2xo5qnintvwkp4oayai3fss26ecyvnalym44ywp45kj3y2q,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("IpoRequest")),
            values: Read.member(
              object,
              "values",
              SharedW3nktnsetsh5kw2buypa3imf32pqkaxlitbk46df2ljikzse55sq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("LastYearTax")),
            values: Read.member(
              object,
              "values",
              SharedPmdoymfq5fdomcsfdfloofkge6p3e63alcqdz5cvlcwxrtlaxg4a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Law")),
            values: Read.member(
              object,
              "values",
              Shared6dvffrk67sfgvi7pzqiw7blyhgo77ig2c3gmdjdbpna2fzeceuiq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Listing")),
            values: Read.member(
              object,
              "values",
              SharedV6azrsi5ie2khpcvhyxvig4p2szudvi7dpnvafsfeqghzofnytlq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Operations")),
            values: Read.member(
              object,
              "values",
              SharedWwc2gydcfjn23lm4y2rmqsdxzfexw5lglldhm4qyt3hqw37rl5qa,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("RdConcept")),
            values: Read.member(
              object,
              "values",
              SharedH6zbqptjk5tutkhp427j672ylhsun5mb6uicymtfabneutinygqq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("RdOverride")),
            values: Read.member(
              object,
              "values",
              SharedVfc6mdh6wxklmfwkpqquuddrj4aez2nbvwhwexe2a3ygd4jt2aea,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("RealizedOutside")),
            values: Read.member(
              object,
              "values",
              SharedG2cu2kdenc6ha5nryjkqleaxqddahgoovqush7jdzqxea6eoci5a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Recipient")),
            values: Read.member(
              object,
              "values",
              SharedOoaf5zjywvj6qqdexvlct3wocgh6gy4jp7m2rx3unmuliyn4qpyq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Roth")),
            values: Read.member(
              object,
              "values",
              SharedFhif23lzqeozfyv7gqrxjr7tqx4k7x466qhtatb4kr4p7mgpyu2a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Sender")),
            values: Read.member(
              object,
              "values",
              SharedUc4fjomtvkeoomjgh4slr27v55scergvte3qo7gngvstmohncssa,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Trading")),
            values: Read.member(
              object,
              "values",
              SharedJj54up2h3efv26kjijn2jczddoa7dzrjifnldxaw3m3op7ablibq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("key")),
            relation: Read.member(object, "relation", Read.literal("Withheld")),
            values: Read.member(
              object,
              "values",
              SharedPmdoymfq5fdomcsfdfloofkge6p3e63alcqdz5cvlcwxrtlaxg4a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  slippageCeiling: Read.optionalMember(
                    object,
                    "slippageCeiling",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Alerts")),
            values: Read.member(
              object,
              "values",
              Shared4dwr5u3u7z4udgibxkhibob7vu7dwrsc7zaqd2ikln2vymr6mola,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  cik: Read.optionalMember(
                    object,
                    "cik",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  of: Read.optionalMember(
                    object,
                    "of",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Alias")),
            values: Read.member(
              object,
              "values",
              SharedVgn54jyn4ydkfe2dlbxyr4s3yh4vukitxd74khfqt6iywra6ru4q,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  cik: Read.optionalMember(
                    object,
                    "cik",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  ticker: Read.optionalMember(
                    object,
                    "ticker",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Candidate")),
            values: Read.member(
              object,
              "values",
              SharedEmvvn2rlwj2oew3h5dcwkeqt7tsaiv7e6bzixomdnaznij4jwo4a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              SharedAvszflmzuctja72fhwugn75sqctgmoycmejgxqgccu3we6lquqsa,
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("CarriedIn")),
            values: Read.member(
              object,
              "values",
              SharedA3zpejv7yfes5v3xfsdjh3rtv32ylx7q6otnvaapwzvjibo5cqxa,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  basisValue: Read.optionalMember(
                    object,
                    "basisValue",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  carryDiscount: Read.optionalMember(
                    object,
                    "carryDiscount",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  cliffFrom: Read.optionalMember(
                    object,
                    "cliffFrom",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  covarianceWindow: Read.optionalMember(
                    object,
                    "covarianceWindow",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  gainFlow: Read.optionalMember(
                    object,
                    "gainFlow",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  gamma: Read.optionalMember(
                    object,
                    "gamma",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  kappa: Read.optionalMember(
                    object,
                    "kappa",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Decision")),
            values: Read.member(
              object,
              "values",
              Shared53olzkdq3hfbl2gtzt35bjazxqwoiixlahaho2vabzg4gnoyo23a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  ordinaryPerReceipt: Read.optionalMember(
                    object,
                    "ordinaryPerReceipt",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  reason: Read.optionalMember(
                    object,
                    "reason",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  ticker: Read.optionalMember(
                    object,
                    "ticker",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Depositary")),
            values: Read.member(
              object,
              "values",
              Shared67i5qu6kiq3pfrehosmebzm46ma43nap76em4y3liapuw3uw6wlq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq,
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Dividends")),
            values: Read.member(
              object,
              "values",
              SharedPmdoymfq5fdomcsfdfloofkge6p3e63alcqdz5cvlcwxrtlaxg4a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  from: Read.optionalMember(
                    object,
                    "from",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  made: Read.optionalMember(
                    object,
                    "made",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  note: Read.optionalMember(
                    object,
                    "note",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Edition")),
            values: Read.member(
              object,
              "values",
              SharedWm6mosr5dhxjneiwo4s23unbx46zxv6fr4v4u3ctfqdxucf6wk7a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  intensity: Read.optionalMember(
                    object,
                    "intensity",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  reason: Read.optionalMember(
                    object,
                    "reason",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  ticker: Read.optionalMember(
                    object,
                    "ticker",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("HandIntensity")),
            values: Read.member(
              object,
              "values",
              SharedSiu2kezv3fzmro2ghoek6o67xtynaxmmqq3lqdsokxoc6o3oz5cq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  asOf: Read.optionalMember(
                    object,
                    "asOf",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  reason: Read.optionalMember(
                    object,
                    "reason",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  shares: Read.optionalMember(
                    object,
                    "shares",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  ticker: Read.optionalMember(
                    object,
                    "ticker",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("HandShares")),
            values: Read.member(
              object,
              "values",
              SharedHxuudfpadrxkvv77e76hvil3tirzqmvkjjo4jguuhd4sfuryyn6a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  cik: Read.optionalMember(
                    object,
                    "cik",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  primaryTicker: Read.optionalMember(
                    object,
                    "primaryTicker",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Identity")),
            values: Read.member(
              object,
              "values",
              SharedOhrjqquf2wjdqyfbfnhx4pwp4bs5etnzqp3b3wxnbcgziq32twsa,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  buffer: Read.optionalMember(
                    object,
                    "buffer",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  enter: Read.optionalMember(
                    object,
                    "enter",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  persist: Read.optionalMember(
                    object,
                    "persist",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  rankWindow: Read.optionalMember(
                    object,
                    "rankWindow",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  size: Read.optionalMember(
                    object,
                    "size",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  stay: Read.optionalMember(
                    object,
                    "stay",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("IndexRule")),
            values: Read.member(
              object,
              "values",
              Shared53sxw2xo5qnintvwkp4oayai3fss26ecyvnalym44ywp45kj3y2q,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  cik: Read.optionalMember(
                    object,
                    "cik",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  dollars: Read.optionalMember(
                    object,
                    "dollars",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  ipo: Read.optionalMember(
                    object,
                    "ipo",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  made: Read.optionalMember(
                    object,
                    "made",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  ticker: Read.optionalMember(
                    object,
                    "ticker",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("IpoRequest")),
            values: Read.member(
              object,
              "values",
              SharedW3nktnsetsh5kw2buypa3imf32pqkaxlitbk46df2ljikzse55sq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq,
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("LastYearTax")),
            values: Read.member(
              object,
              "values",
              SharedPmdoymfq5fdomcsfdfloofkge6p3e63alcqdz5cvlcwxrtlaxg4a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  longTermAfter: Read.optionalMember(
                    object,
                    "longTermAfter",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  longTermHigh: Read.optionalMember(
                    object,
                    "longTermHigh",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  longTermLow: Read.optionalMember(
                    object,
                    "longTermLow",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  longTermTop: Read.optionalMember(
                    object,
                    "longTermTop",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  lossOffset: Read.optionalMember(
                    object,
                    "lossOffset",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  niit: Read.optionalMember(
                    object,
                    "niit",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  ordinary: Read.optionalMember(
                    object,
                    "ordinary",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  ordinaryTaxable: Read.optionalMember(
                    object,
                    "ordinaryTaxable",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  safeHarbor: Read.optionalMember(
                    object,
                    "safeHarbor",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  year: Read.optionalMember(
                    object,
                    "year",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Law")),
            values: Read.member(
              object,
              "values",
              Shared6dvffrk67sfgvi7pzqiw7blyhgo77ig2c3gmdjdbpna2fzeceuiq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  cik: Read.optionalMember(
                    object,
                    "cik",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  intensity: Read.optionalMember(
                    object,
                    "intensity",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  price: Read.optionalMember(
                    object,
                    "price",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  shares: Read.optionalMember(
                    object,
                    "shares",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  ticker: Read.optionalMember(
                    object,
                    "ticker",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Listing")),
            values: Read.member(
              object,
              "values",
              SharedV6azrsi5ie2khpcvhyxvig4p2szudvi7dpnvafsfeqghzofnytlq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  maxMembershipChangesPerWeek: Read.optionalMember(
                    object,
                    "maxMembershipChangesPerWeek",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  maxSaleShare: Read.optionalMember(
                    object,
                    "maxSaleShare",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  maxSoldShare: Read.optionalMember(
                    object,
                    "maxSoldShare",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  maxSpread: Read.optionalMember(
                    object,
                    "maxSpread",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  quoteFreshnessSeconds: Read.optionalMember(
                    object,
                    "quoteFreshnessSeconds",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Operations")),
            values: Read.member(
              object,
              "values",
              SharedWwc2gydcfjn23lm4y2rmqsdxzfexw5lglldhm4qyt3hqw37rl5qa,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  cik: Read.optionalMember(
                    object,
                    "cik",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  concept: Read.optionalMember(
                    object,
                    "concept",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("RdConcept")),
            values: Read.member(
              object,
              "values",
              SharedH6zbqptjk5tutkhp427j672ylhsun5mb6uicymtfabneutinygqq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  cik: Read.optionalMember(
                    object,
                    "cik",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  concepts: Read.optionalMember(
                    object,
                    "concepts",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  sentence: Read.optionalMember(
                    object,
                    "sentence",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("RdOverride")),
            values: Read.member(
              object,
              "values",
              SharedVfc6mdh6wxklmfwkpqquuddrj4aez2nbvwhwexe2a3ygd4jt2aea,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              SharedAvszflmzuctja72fhwugn75sqctgmoycmejgxqgccu3we6lquqsa,
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("RealizedOutside")),
            values: Read.member(
              object,
              "values",
              SharedG2cu2kdenc6ha5nryjkqleaxqddahgoovqush7jdzqxea6eoci5a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  to: Read.optionalMember(
                    object,
                    "to",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Recipient")),
            values: Read.member(
              object,
              "values",
              SharedOoaf5zjywvj6qqdexvlct3wocgh6gy4jp7m2rx3unmuliyn4qpyq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  asOf: Read.optionalMember(
                    object,
                    "asOf",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  dollars: Read.optionalMember(
                    object,
                    "dollars",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Roth")),
            values: Read.member(
              object,
              "values",
              SharedFhif23lzqeozfyv7gqrxjr7tqx4k7x466qhtatb4kr4p7mgpyu2a,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  from: Read.optionalMember(
                    object,
                    "from",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  recipients: Read.optionalMember(
                    object,
                    "recipients",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Sender")),
            values: Read.member(
              object,
              "values",
              SharedUc4fjomtvkeoomjgh4slr27v55scergvte3qo7gngvstmohncssa,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              Read.object(
                (object) => ({
                  edition: Read.optionalMember(
                    object,
                    "edition",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                  live: Read.optionalMember(
                    object,
                    "live",
                    Read.enumeration(["clock", "place", "call"]),
                  ),
                }),
                false,
              ),
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Trading")),
            values: Read.member(
              object,
              "values",
              SharedJj54up2h3efv26kjijn2jczddoa7dzrjifnldxaw3m3op7ablibq,
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            drawn: Read.member(
              object,
              "drawn",
              SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq,
            ),
            kind: Read.member(object, "kind", Read.literal("drawn")),
            relation: Read.member(object, "relation", Read.literal("Withheld")),
            values: Read.member(
              object,
              "values",
              SharedPmdoymfq5fdomcsfdfloofkge6p3e63alcqdz5cvlcwxrtlaxg4a,
            ),
          }),
          false,
        ),
      ]),
    ),
  }),
  false,
);

export type SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa = Read.TypeOf<
  typeof SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa
>;

export const SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa = Read.string;

export type SharedE2cuntds4jfuy77l4mmtehwqfy5jlqltohdf5bcugmspxzzs6xua = Read.TypeOf<
  typeof SharedE2cuntds4jfuy77l4mmtehwqfy5jlqltohdf5bcugmspxzzs6xua
>;

export const SharedE2cuntds4jfuy77l4mmtehwqfy5jlqltohdf5bcugmspxzzs6xua = Read.object(
  (object) => ({
    _tag: Read.member(object, "_tag", Read.literal("paramRejected")),
    message: Read.member(object, "message", Read.string),
    param: Read.member(
      object,
      "param",
      Read.oneOf([
        Read.object(
          (object) => ({
            kind: Read.member(object, "kind", Read.literal("scalar")),
            name: Read.member(object, "name", Read.string),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            field: Read.member(object, "field", Read.string),
            kind: Read.member(object, "kind", Read.literal("field")),
            name: Read.member(object, "name", Read.string),
          }),
          false,
        ),
      ]),
    ),
    retry: Read.member(object, "retry", Read.literal("never")),
  }),
  false,
);

export type SharedEmvvn2rlwj2oew3h5dcwkeqt7tsaiv7e6bzixomdnaznij4jwo4a = Read.TypeOf<
  typeof SharedEmvvn2rlwj2oew3h5dcwkeqt7tsaiv7e6bzixomdnaznij4jwo4a
>;

export const SharedEmvvn2rlwj2oew3h5dcwkeqt7tsaiv7e6bzixomdnaznij4jwo4a = Read.object(
  (object) => ({
    cik: Read.optionalMember(
      object,
      "cik",
      SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
    ),
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    ticker: Read.optionalMember(
      object,
      "ticker",
      SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
    ),
  }),
  false,
);

export type SharedFhif23lzqeozfyv7gqrxjr7tqx4k7x466qhtatb4kr4p7mgpyu2a = Read.TypeOf<
  typeof SharedFhif23lzqeozfyv7gqrxjr7tqx4k7x466qhtatb4kr4p7mgpyu2a
>;

export const SharedFhif23lzqeozfyv7gqrxjr7tqx4k7x466qhtatb4kr4p7mgpyu2a = Read.object(
  (object) => ({
    asOf: Read.optionalMember(
      object,
      "asOf",
      Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
    ),
    dollars: Read.optionalMember(
      object,
      "dollars",
      SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
    ),
  }),
  false,
);

export type SharedG2cu2kdenc6ha5nryjkqleaxqddahgoovqush7jdzqxea6eoci5a = Read.TypeOf<
  typeof SharedG2cu2kdenc6ha5nryjkqleaxqddahgoovqush7jdzqxea6eoci5a
>;

export const SharedG2cu2kdenc6ha5nryjkqleaxqddahgoovqush7jdzqxea6eoci5a = Read.object(
  (object) => ({
    asOf: Read.optionalMember(
      object,
      "asOf",
      Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
    ),
    character: Read.optionalMember(object, "character", Read.enumeration(["short", "long"])),
    dollars: Read.optionalMember(
      object,
      "dollars",
      SharedR5qx6i4hzqvglr3rnzfpacqdcj5a43jp5nglbm43g4dbrvhazrkq,
    ),
    year: Read.optionalMember(
      object,
      "year",
      Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq,
    ),
  }),
  false,
);

export type SharedH6zbqptjk5tutkhp427j672ylhsun5mb6uicymtfabneutinygqq = Read.TypeOf<
  typeof SharedH6zbqptjk5tutkhp427j672ylhsun5mb6uicymtfabneutinygqq
>;

export const SharedH6zbqptjk5tutkhp427j672ylhsun5mb6uicymtfabneutinygqq = Read.object(
  (object) => ({
    cik: Read.optionalMember(
      object,
      "cik",
      SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
    ),
    concept: Read.optionalMember(
      object,
      "concept",
      SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma,
    ),
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
  }),
  false,
);

export type SharedHsu62pzf53bmizrtbyk5lqcpqubusq4j34kbetzvujk3gz7ycfma = Read.TypeOf<
  typeof SharedHsu62pzf53bmizrtbyk5lqcpqubusq4j34kbetzvujk3gz7ycfma
>;

export const SharedHsu62pzf53bmizrtbyk5lqcpqubusq4j34kbetzvujk3gz7ycfma = Read.object(
  (object) => ({
    facts: Read.member(
      object,
      "facts",
      Read.object(() => ({}), false),
    ),
    params: Read.member(
      object,
      "params",
      Read.object(() => ({}), false),
    ),
  }),
  false,
);

export type SharedHuqyxyc5rrabyxkqven6daixhat444e2qv7rre325g4cefgommsq = Read.TypeOf<
  typeof SharedHuqyxyc5rrabyxkqven6daixhat444e2qv7rre325g4cefgommsq
>;

export const SharedHuqyxyc5rrabyxkqven6daixhat444e2qv7rre325g4cefgommsq = Read.object(
  (object) => ({
    _tag: Read.member(object, "_tag", Read.literal("unavailable")),
    message: Read.member(object, "message", Read.string),
    reason: Read.member(
      object,
      "reason",
      Read.object(
        (object) => ({
          _tag: Read.member(
            object,
            "_tag",
            Read.enumeration([
              "connectionRefused",
              "hostUnreachable",
              "hostUnresolved",
              "timedOut",
              "connectionClosed",
              "serverDown",
              "tooManyConnections",
              "providerUnavailable",
              "layerReleased",
              "verifierUnavailable",
              "sessionLost",
              "slotInvalidated",
              "leaderFailed",
            ]),
          ),
        }),
        false,
      ),
    ),
    retry: Read.member(object, "retry", Read.literal("safe")),
  }),
  false,
);

export type SharedHxuudfpadrxkvv77e76hvil3tirzqmvkjjo4jguuhd4sfuryyn6a = Read.TypeOf<
  typeof SharedHxuudfpadrxkvv77e76hvil3tirzqmvkjjo4jguuhd4sfuryyn6a
>;

export const SharedHxuudfpadrxkvv77e76hvil3tirzqmvkjjo4jguuhd4sfuryyn6a = Read.object(
  (object) => ({
    asOf: Read.optionalMember(
      object,
      "asOf",
      Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
    ),
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    reason: Read.optionalMember(
      object,
      "reason",
      SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
    ),
    shares: Read.optionalMember(
      object,
      "shares",
      SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
    ),
    ticker: Read.optionalMember(
      object,
      "ticker",
      SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
    ),
  }),
  false,
);

export type SharedIear7uqqvganl2lqo7n65uka7m6w7i4hwn3kd226kv3qgipqm5uq = Read.TypeOf<
  typeof SharedIear7uqqvganl2lqo7n65uka7m6w7i4hwn3kd226kv3qgipqm5uq
>;

export const SharedIear7uqqvganl2lqo7n65uka7m6w7i4hwn3kd226kv3qgipqm5uq = Read.array(
  Read.object(
    (object) => ({
      asOf: Read.member(object, "asOf", Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa),
      dollars: Read.member(
        object,
        "dollars",
        SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
      ),
      year: Read.member(object, "year", Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq),
    }),
    false,
  ),
);

export type SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma = Read.TypeOf<
  typeof SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma
>;

export const SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma = Read.string;

export type SharedJj54up2h3efv26kjijn2jczddoa7dzrjifnldxaw3m3op7ablibq = Read.TypeOf<
  typeof SharedJj54up2h3efv26kjijn2jczddoa7dzrjifnldxaw3m3op7ablibq
>;

export const SharedJj54up2h3efv26kjijn2jczddoa7dzrjifnldxaw3m3op7ablibq = Read.object(
  (object) => ({
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    live: Read.optionalMember(object, "live", Read.boolean),
  }),
  false,
);

export type SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq = Read.TypeOf<
  typeof SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq
>;

export const SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq = Read.string;

export type SharedMdanitt7i25xr2uhxuatflhcphwz7hmten5fbqdel75cqq4lj6eq = Read.TypeOf<
  typeof SharedMdanitt7i25xr2uhxuatflhcphwz7hmten5fbqdel75cqq4lj6eq
>;

export const SharedMdanitt7i25xr2uhxuatflhcphwz7hmten5fbqdel75cqq4lj6eq = Read.array(
  Read.object(
    (object) => ({
      edition: Read.member(
        object,
        "edition",
        Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
      ),
      live: Read.member(object, "live", Read.boolean),
    }),
    false,
  ),
);

export type SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa = Read.TypeOf<
  typeof SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa
>;

export const SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa = Read.string;

export type SharedNobbqbx4akjnrmgfrgshari6kt6otj7ki26h3l52vruat6i5vuhq = Read.TypeOf<
  typeof SharedNobbqbx4akjnrmgfrgshari6kt6otj7ki26h3l52vruat6i5vuhq
>;

export const SharedNobbqbx4akjnrmgfrgshari6kt6otj7ki26h3l52vruat6i5vuhq = Read.object(
  (object) => ({
    _tag: Read.member(object, "_tag", Read.literal("unchanged")),
    reads: Read.member(
      object,
      "reads",
      Read.object(() => ({}), false),
    ),
  }),
  false,
);

export type SharedOhrjqquf2wjdqyfbfnhx4pwp4bs5etnzqp3b3wxnbcgziq32twsa = Read.TypeOf<
  typeof SharedOhrjqquf2wjdqyfbfnhx4pwp4bs5etnzqp3b3wxnbcgziq32twsa
>;

export const SharedOhrjqquf2wjdqyfbfnhx4pwp4bs5etnzqp3b3wxnbcgziq32twsa = Read.object(
  (object) => ({
    cik: Read.optionalMember(
      object,
      "cik",
      SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
    ),
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    primaryTicker: Read.optionalMember(
      object,
      "primaryTicker",
      SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
    ),
  }),
  false,
);

export type SharedOoaf5zjywvj6qqdexvlct3wocgh6gy4jp7m2rx3unmuliyn4qpyq = Read.TypeOf<
  typeof SharedOoaf5zjywvj6qqdexvlct3wocgh6gy4jp7m2rx3unmuliyn4qpyq
>;

export const SharedOoaf5zjywvj6qqdexvlct3wocgh6gy4jp7m2rx3unmuliyn4qpyq = Read.object(
  (object) => ({
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    to: Read.optionalMember(
      object,
      "to",
      Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq,
    ),
  }),
  false,
);

export type SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa = Read.TypeOf<
  typeof SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa
>;

export const SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa = Read.string;

export type SharedPmdoymfq5fdomcsfdfloofkge6p3e63alcqdz5cvlcwxrtlaxg4a = Read.TypeOf<
  typeof SharedPmdoymfq5fdomcsfdfloofkge6p3e63alcqdz5cvlcwxrtlaxg4a
>;

export const SharedPmdoymfq5fdomcsfdfloofkge6p3e63alcqdz5cvlcwxrtlaxg4a = Read.object(
  (object) => ({
    asOf: Read.optionalMember(
      object,
      "asOf",
      Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
    ),
    dollars: Read.optionalMember(
      object,
      "dollars",
      SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
    ),
    year: Read.optionalMember(
      object,
      "year",
      Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq,
    ),
  }),
  false,
);

export type SharedPwg5hrjtrrrbm4uvumlrz4uit3x5sqsthdyiabgy3j2nl52rie2a = Read.TypeOf<
  typeof SharedPwg5hrjtrrrbm4uvumlrz4uit3x5sqsthdyiabgy3j2nl52rie2a
>;

export const SharedPwg5hrjtrrrbm4uvumlrz4uit3x5sqsthdyiabgy3j2nl52rie2a = Read.object(
  (object) => ({
    _tag: Read.member(object, "_tag", Read.literal("credentialRefused")),
    message: Read.member(object, "message", Read.string),
    reason: Read.member(
      object,
      "reason",
      Read.object(
        (object) => ({
          _tag: Read.member(
            object,
            "_tag",
            Read.enumeration([
              "providerRefused",
              "passwordRefused",
              "loginRefused",
              "tlsUnverified",
              "driverRefused",
            ]),
          ),
        }),
        false,
      ),
    ),
    retry: Read.member(object, "retry", Read.literal("never")),
  }),
  false,
);

export type SharedQbnov3mjni7sr32w73r4q7ponozzm5zq5rpftkbzo5iqpcc2qqka = Read.TypeOf<
  typeof SharedQbnov3mjni7sr32w73r4q7ponozzm5zq5rpftkbzo5iqpcc2qqka
>;

export const SharedQbnov3mjni7sr32w73r4q7ponozzm5zq5rpftkbzo5iqpcc2qqka = Read.object(
  (object) => ({
    _tag: Read.member(object, "_tag", Read.literal("stale")),
    message: Read.member(object, "message", Read.string),
    reason: Read.member(
      object,
      "reason",
      Read.object(
        (object) => ({
          _tag: Read.member(
            object,
            "_tag",
            Read.enumeration(["migrating", "migrated", "wireOther"]),
          ),
        }),
        false,
      ),
    ),
    retry: Read.member(object, "retry", Read.literal("never")),
  }),
  false,
);

export type SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq = Read.TypeOf<
  typeof SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
>;

export const SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq = Read.allOf(Read.string, [
  Read.maxLength(4000),
]);

export type SharedR5qx6i4hzqvglr3rnzfpacqdcj5a43jp5nglbm43g4dbrvhazrkq = Read.TypeOf<
  typeof SharedR5qx6i4hzqvglr3rnzfpacqdcj5a43jp5nglbm43g4dbrvhazrkq
>;

export const SharedR5qx6i4hzqvglr3rnzfpacqdcj5a43jp5nglbm43g4dbrvhazrkq = Read.string;

export type SharedR6ozbdam6ce2eorq3fezxw7daojybvqwrelazd2sd7jv4q2m72pa = Read.TypeOf<
  typeof SharedR6ozbdam6ce2eorq3fezxw7daojybvqwrelazd2sd7jv4q2m72pa
>;

export const SharedR6ozbdam6ce2eorq3fezxw7daojybvqwrelazd2sd7jv4q2m72pa = Read.array(
  Read.object(
    (object) => ({
      edition: Read.member(
        object,
        "edition",
        Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
      ),
      to: Read.member(object, "to", Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq),
    }),
    false,
  ),
);

export type SharedSiu2kezv3fzmro2ghoek6o67xtynaxmmqq3lqdsokxoc6o3oz5cq = Read.TypeOf<
  typeof SharedSiu2kezv3fzmro2ghoek6o67xtynaxmmqq3lqdsokxoc6o3oz5cq
>;

export const SharedSiu2kezv3fzmro2ghoek6o67xtynaxmmqq3lqdsokxoc6o3oz5cq = Read.object(
  (object) => ({
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    intensity: Read.optionalMember(
      object,
      "intensity",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    reason: Read.optionalMember(
      object,
      "reason",
      SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
    ),
    ticker: Read.optionalMember(
      object,
      "ticker",
      SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
    ),
  }),
  false,
);

export type SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a = Read.TypeOf<
  typeof SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a
>;

export const SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a = Read.string;

export type SharedUc4fjomtvkeoomjgh4slr27v55scergvte3qo7gngvstmohncssa = Read.TypeOf<
  typeof SharedUc4fjomtvkeoomjgh4slr27v55scergvte3qo7gngvstmohncssa
>;

export const SharedUc4fjomtvkeoomjgh4slr27v55scergvte3qo7gngvstmohncssa = Read.object(
  (object) => ({
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    from: Read.optionalMember(
      object,
      "from",
      Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq,
    ),
    recipients: Read.optionalMember(
      object,
      "recipients",
      Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda,
    ),
  }),
  false,
);

export type SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q = Read.TypeOf<
  typeof SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
>;

export const SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q = Read.object(
  (object) => ({
    added: Read.member(object, "added", SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa),
    deleted: Read.member(
      object,
      "deleted",
      SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa,
    ),
    put: Read.member(object, "put", SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa),
  }),
  false,
);

export type SharedUxo63cwv2uoaby5axs435pbsq53ldo3fuokkhfj63wcnmhd6g3za = Read.TypeOf<
  typeof SharedUxo63cwv2uoaby5axs435pbsq53ldo3fuokkhfj63wcnmhd6g3za
>;

export const SharedUxo63cwv2uoaby5axs435pbsq53ldo3fuokkhfj63wcnmhd6g3za = Read.array(
  Read.object(
    (object) => ({
      asOf: Read.member(object, "asOf", Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa),
      dollars: Read.member(
        object,
        "dollars",
        SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
      ),
      year: Read.member(object, "year", Shared5rifwbt4qc2sqf3q4kj5lopyjc62v5j3hot2zmckuntr6d6t47nq),
    }),
    false,
  ),
);

export type SharedV6azrsi5ie2khpcvhyxvig4p2szudvi7dpnvafsfeqghzofnytlq = Read.TypeOf<
  typeof SharedV6azrsi5ie2khpcvhyxvig4p2szudvi7dpnvafsfeqghzofnytlq
>;

export const SharedV6azrsi5ie2khpcvhyxvig4p2szudvi7dpnvafsfeqghzofnytlq = Read.object(
  (object) => ({
    cik: Read.optionalMember(
      object,
      "cik",
      SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
    ),
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    intensity: Read.optionalMember(
      object,
      "intensity",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    price: Read.optionalMember(
      object,
      "price",
      SharedP6bt4co5fevuvhv45vzc543sebb4nrfkr3wjv3rmpwpammpr3opa,
    ),
    shares: Read.optionalMember(
      object,
      "shares",
      SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
    ),
    ticker: Read.optionalMember(
      object,
      "ticker",
      SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
    ),
  }),
  false,
);

export type SharedVfc6mdh6wxklmfwkpqquuddrj4aez2nbvwhwexe2a3ygd4jt2aea = Read.TypeOf<
  typeof SharedVfc6mdh6wxklmfwkpqquuddrj4aez2nbvwhwexe2a3ygd4jt2aea
>;

export const SharedVfc6mdh6wxklmfwkpqquuddrj4aez2nbvwhwexe2a3ygd4jt2aea = Read.object(
  (object) => ({
    cik: Read.optionalMember(
      object,
      "cik",
      SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
    ),
    concepts: Read.optionalMember(
      object,
      "concepts",
      Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda,
    ),
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    sentence: Read.optionalMember(
      object,
      "sentence",
      SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
    ),
  }),
  false,
);

export type SharedVgn54jyn4ydkfe2dlbxyr4s3yh4vukitxd74khfqt6iywra6ru4q = Read.TypeOf<
  typeof SharedVgn54jyn4ydkfe2dlbxyr4s3yh4vukitxd74khfqt6iywra6ru4q
>;

export const SharedVgn54jyn4ydkfe2dlbxyr4s3yh4vukitxd74khfqt6iywra6ru4q = Read.object(
  (object) => ({
    cik: Read.optionalMember(
      object,
      "cik",
      SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
    ),
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    of: Read.optionalMember(
      object,
      "of",
      SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
    ),
  }),
  false,
);

export type SharedVhy34fdrkxxfe7li6sxbv7puxznqooskywoivgecdau2hfncwmna = Read.TypeOf<
  typeof SharedVhy34fdrkxxfe7li6sxbv7puxznqooskywoivgecdau2hfncwmna
>;

export const SharedVhy34fdrkxxfe7li6sxbv7puxznqooskywoivgecdau2hfncwmna = Read.object(
  (object) => ({
    _tag: Read.member(object, "_tag", Read.literal("input")),
    message: Read.member(object, "message", Read.string),
    reason: Read.member(
      object,
      "reason",
      Read.oneOf([
        Read.object(
          (object) => ({
            _tag: Read.member(
              object,
              "_tag",
              Read.enumeration(["wireAbsent", "bodyUnreadable", "bodyNoJson"]),
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            _tag: Read.member(object, "_tag", Read.literal("unparsed")),
            at: Read.member(object, "at", Read.array(Read.oneOf([Read.string, Read.integer]))),
            kind: Read.member(
              object,
              "kind",
              Read.enumeration([
                "binary32",
                "dimensions",
                "handle",
                "json",
                "members",
                "network",
                "range",
                "repeated",
                "scale",
                "rangeOrder",
                "rangeWidth",
                "spelling",
                "text",
                "vectorNorm",
              ]),
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            _tag: Read.member(object, "_tag", Read.literal("encoding")),
            fault: Read.member(
              object,
              "fault",
              Read.enumeration([
                "decimalNumber",
                "decimalType",
                "decimalSyntax",
                "decimalRange",
                "numericTypmod",
                "numericScale",
                "numericOverflow",
                "numericInfinity",
                "numericNaN",
                "numericBound",
                "moneyType",
                "moneyRange",
                "moneySpecial",
                "integerType",
                "integerRange",
                "instantRange",
                "floatType",
                "float4Inexact",
                "float4Overflow",
                "float4Underflow",
                "boolType",
                "uuidSyntax",
                "dateSyntax",
                "inetSyntax",
                "cidrSyntax",
                "cidrHostBits",
                "textType",
                "textNul",
                "textSurrogate",
                "textNotNfc",
                "textBytes",
                "byteaType",
                "byteaLength",
                "byteaCollision",
                "byteaChanged",
                "byteaLiteral",
                "sha256Value",
                "sha256Syntax",
                "codeHandle",
                "codeSubset",
                "bitType",
                "bitMember",
                "rangeType",
                "rangeEndpoint",
                "rangeOrder",
                "rangeWidth",
                "vectorType",
                "vectorDimensions",
                "vectorNonFinite",
                "vectorNorm",
                "searchLiteral",
                "untypedLiteral",
                "variantType",
                "variantTag",
                "factShape",
                "nullValue",
              ]),
            ),
            place: Read.member(
              object,
              "place",
              Read.oneOf([
                Read.object(
                  (object) => ({
                    _tag: Read.member(object, "_tag", Read.literal("Slot")),
                    name: Read.member(object, "name", Read.string),
                  }),
                  false,
                ),
                Read.object(
                  (object) => ({ _tag: Read.member(object, "_tag", Read.literal("Fact")) }),
                  false,
                ),
                Read.object(
                  (object) => ({
                    _tag: Read.member(object, "_tag", Read.literal("Field")),
                    field: Read.member(object, "field", Read.string),
                    relation: Read.member(object, "relation", Read.string),
                  }),
                  false,
                ),
              ]),
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            _tag: Read.member(object, "_tag", Read.literal("tooLarge")),
            bound: Read.member(
              object,
              "bound",
              Read.oneOf([
                Read.object(
                  (object) => ({
                    bytes: Read.member(
                      object,
                      "bytes",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                    kind: Read.member(object, "kind", Read.literal("message")),
                    limit: Read.member(
                      object,
                      "limit",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                    statement: Read.member(
                      object,
                      "statement",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                  }),
                  false,
                ),
                Read.object(
                  (object) => ({
                    column: Read.member(object, "column", Read.string),
                    input: Read.member(object, "input", Read.string),
                    kind: Read.member(object, "kind", Read.literal("literal")),
                    limit: Read.member(
                      object,
                      "limit",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                  }),
                  false,
                ),
                Read.object(
                  (object) => ({
                    column: Read.member(object, "column", Read.string),
                    count: Read.member(
                      object,
                      "count",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                    input: Read.member(object, "input", Read.string),
                    kind: Read.member(object, "kind", Read.literal("elements")),
                    limit: Read.member(
                      object,
                      "limit",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                  }),
                  false,
                ),
                Read.object(
                  (object) => ({
                    bytes: Read.member(
                      object,
                      "bytes",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                    column: Read.member(object, "column", Read.string),
                    input: Read.member(object, "input", Read.string),
                    kind: Read.member(object, "kind", Read.literal("memory")),
                    limit: Read.member(
                      object,
                      "limit",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                  }),
                  false,
                ),
                Read.object(
                  (object) => ({
                    count: Read.member(
                      object,
                      "count",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                    kind: Read.member(object, "kind", Read.literal("facts")),
                    limit: Read.member(
                      object,
                      "limit",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                  }),
                  false,
                ),
                Read.object(
                  (object) => ({
                    bytes: Read.member(
                      object,
                      "bytes",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                    kind: Read.member(object, "kind", Read.literal("flight")),
                    limit: Read.member(
                      object,
                      "limit",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                  }),
                  false,
                ),
                Read.object(
                  (object) => ({
                    bytes: Read.member(
                      object,
                      "bytes",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                    input: Read.member(object, "input", Read.string),
                    kind: Read.member(object, "kind", Read.literal("input")),
                    limit: Read.member(
                      object,
                      "limit",
                      Read.allOf(Read.integer, [Read.minimum(0)]),
                    ),
                  }),
                  false,
                ),
              ]),
            ),
          }),
          false,
        ),
        Read.object(
          (object) => ({
            _tag: Read.member(object, "_tag", Read.literal("refused")),
            fault: Read.member(
              object,
              "fault",
              Read.oneOf([
                Read.object(
                  (object) => ({
                    kind: Read.member(
                      object,
                      "kind",
                      Read.enumeration(["envelope", "params", "facts", "window", "size", "anchor"]),
                    ),
                  }),
                  false,
                ),
                Read.object(
                  (object) => ({
                    kind: Read.member(object, "kind", Read.literal("undeclared")),
                    parameter: Read.member(object, "parameter", Read.string),
                    program: Read.member(object, "program", Read.string),
                  }),
                  false,
                ),
              ]),
            ),
          }),
          false,
        ),
      ]),
    ),
    retry: Read.member(object, "retry", Read.literal("never")),
  }),
  false,
);

export type SharedW3nktnsetsh5kw2buypa3imf32pqkaxlitbk46df2ljikzse55sq = Read.TypeOf<
  typeof SharedW3nktnsetsh5kw2buypa3imf32pqkaxlitbk46df2ljikzse55sq
>;

export const SharedW3nktnsetsh5kw2buypa3imf32pqkaxlitbk46df2ljikzse55sq = Read.object(
  (object) => ({
    cik: Read.optionalMember(
      object,
      "cik",
      SharedTzxbteod5lchn5qjnxm5uodd4qxxmlpzrxqm7i6t2t7dhynldd5a,
    ),
    dollars: Read.optionalMember(
      object,
      "dollars",
      SharedD5h63m32mbd6zzx4g5ntf4mejoenqb32gmr4asjupqxvlp4drbia,
    ),
    ipo: Read.optionalMember(
      object,
      "ipo",
      Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
    ),
    made: Read.optionalMember(
      object,
      "made",
      Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
    ),
    ticker: Read.optionalMember(
      object,
      "ticker",
      SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia,
    ),
  }),
  false,
);

export type SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da = Read.TypeOf<
  typeof SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da
>;

export const SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da = Read.string;

export type SharedWm6mosr5dhxjneiwo4s23unbx46zxv6fr4v4u3ctfqdxucf6wk7a = Read.TypeOf<
  typeof SharedWm6mosr5dhxjneiwo4s23unbx46zxv6fr4v4u3ctfqdxucf6wk7a
>;

export const SharedWm6mosr5dhxjneiwo4s23unbx46zxv6fr4v4u3ctfqdxucf6wk7a = Read.object(
  (object) => ({
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    from: Read.optionalMember(
      object,
      "from",
      Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
    ),
    made: Read.optionalMember(
      object,
      "made",
      Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa,
    ),
    note: Read.optionalMember(
      object,
      "note",
      SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq,
    ),
  }),
  false,
);

export type SharedWwc2gydcfjn23lm4y2rmqsdxzfexw5lglldhm4qyt3hqw37rl5qa = Read.TypeOf<
  typeof SharedWwc2gydcfjn23lm4y2rmqsdxzfexw5lglldhm4qyt3hqw37rl5qa
>;

export const SharedWwc2gydcfjn23lm4y2rmqsdxzfexw5lglldhm4qyt3hqw37rl5qa = Read.object(
  (object) => ({
    edition: Read.optionalMember(
      object,
      "edition",
      Shared7t5ejp65kwh7mgvyk433u54mjnxgwstsosj3h5ddzmt6yh3s2p6a,
    ),
    maxMembershipChangesPerWeek: Read.optionalMember(
      object,
      "maxMembershipChangesPerWeek",
      SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
    ),
    maxSaleShare: Read.optionalMember(
      object,
      "maxSaleShare",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    maxSoldShare: Read.optionalMember(
      object,
      "maxSoldShare",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    maxSpread: Read.optionalMember(
      object,
      "maxSpread",
      SharedKxtb4z7bzp4yp2qt2k3e26lew7f254oqoztm6arlaxxqwuip5ruq,
    ),
    quoteFreshnessSeconds: Read.optionalMember(
      object,
      "quoteFreshnessSeconds",
      SharedDfwg4swoueejwlkunszygmy2rnqbykamo6htuvfqqohoirx3ttwa,
    ),
  }),
  false,
);

export type SharedWycryyddna4jnnk4yxvszpbksrtngz6a63qtbgegzmp5nxlr4xwq = Read.TypeOf<
  typeof SharedWycryyddna4jnnk4yxvszpbksrtngz6a63qtbgegzmp5nxlr4xwq
>;

export const SharedWycryyddna4jnnk4yxvszpbksrtngz6a63qtbgegzmp5nxlr4xwq = Read.object(
  (object) => ({
    _tag: Read.member(object, "_tag", Read.literal("route")),
    message: Read.member(object, "message", Read.string),
    retry: Read.member(object, "retry", Read.literal("never")),
  }),
  false,
);

export type SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia = Read.TypeOf<
  typeof SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia
>;

export const SharedXyurvnxhqhegf64zazpmz3yijbveayp43sqz7thnxc3k26mcibia = Read.string;

export type SharedYl5dgru3lhhglwkuwer2isybug3kp4ahm47xdr4taooqfsvx76kq = Read.TypeOf<
  typeof SharedYl5dgru3lhhglwkuwer2isybug3kp4ahm47xdr4taooqfsvx76kq
>;

export const SharedYl5dgru3lhhglwkuwer2isybug3kp4ahm47xdr4taooqfsvx76kq = Read.array(
  Read.object(
    (object) => ({
      asOf: Read.member(object, "asOf", Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa),
      dollars: Read.member(
        object,
        "dollars",
        SharedW4oajt642axyf5jklsajyvoqxp4ldgvmiolf2kgqnxna2hi662da,
      ),
    }),
    false,
  ),
);

export type SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq = Read.TypeOf<
  typeof SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq
>;

export const SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq = Read.object(
  (object) => ({
    asOf: Read.optionalMember(object, "asOf", Read.enumeration(["clock", "place", "call"])),
    dollars: Read.optionalMember(object, "dollars", Read.enumeration(["clock", "place", "call"])),
    year: Read.optionalMember(object, "year", Read.enumeration(["clock", "place", "call"])),
  }),
  false,
);
