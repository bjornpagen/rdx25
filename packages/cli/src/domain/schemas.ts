import * as Read from "../runtime/read.ts"

export type ComponentsSchemasEditorEditOutcomePropertiesDataContentSchema = Read.TypeOf<
	typeof ComponentsSchemasEditorEditOutcomePropertiesDataContentSchema
>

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
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Alias: Read.member(
										object,
										"Alias",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Candidate: Read.member(
										object,
										"Candidate",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Decision: Read.member(
										object,
										"Decision",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Depositary: Read.member(
										object,
										"Depositary",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Edition: Read.member(
										object,
										"Edition",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									HandIntensity: Read.member(
										object,
										"HandIntensity",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									HandShares: Read.member(
										object,
										"HandShares",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Identity: Read.member(
										object,
										"Identity",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									IndexRule: Read.member(
										object,
										"IndexRule",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Law: Read.member(
										object,
										"Law",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Listing: Read.member(
										object,
										"Listing",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Operations: Read.member(
										object,
										"Operations",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									RdConcept: Read.member(
										object,
										"RdConcept",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									RdOverride: Read.member(
										object,
										"RdOverride",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Recipient: Read.member(
										object,
										"Recipient",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Sender: Read.member(
										object,
										"Sender",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Trading: Read.member(
										object,
										"Trading",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									)
								}),
								false
							)
						),
						reads: Read.member(
							object,
							"reads",
							Read.object(() => ({}), false)
						)
					}),
					false
				),
				SharedNobbqbx4akjnrmgfrgshari6kt6otj7ki26h3l52vruat6i5vuhq
			])
		)
	}),
	false
)

export type ComponentsSchemasEditorEditionUpsertPropertiesDataContentSchema = Read.TypeOf<
	typeof ComponentsSchemasEditorEditionUpsertPropertiesDataContentSchema
>

export const ComponentsSchemasEditorEditionUpsertPropertiesDataContentSchema = Read.object(
	(object) => ({
		after: Read.member(
			object,
			"after",
			Read.nullable(Read.allOf(Read.array(Read.anything), [Read.maxItems(0)]))
		),
		row: Read.member(
			object,
			"row",
			Read.object(
				(object) => ({
					alerts: Read.member(
						object,
						"alerts",
						SharedBxpdeb7rqernteaxtmwn4qhimhxxqfvbw4ad27hovqsojtmqajna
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
										SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
									),
									edition: Read.member(
										object,
										"edition",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									of: Read.member(
										object,
										"of",
										SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
									)
								}),
								false
							)
						)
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
										SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
									),
									edition: Read.member(
										object,
										"edition",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									ticker: Read.member(
										object,
										"ticker",
										SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
									)
								}),
								false
							)
						)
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
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									carryDiscount: Read.member(
										object,
										"carryDiscount",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									cliffFrom: Read.member(
										object,
										"cliffFrom",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									covarianceWindow: Read.member(
										object,
										"covarianceWindow",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									edition: Read.member(
										object,
										"edition",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									gainFlow: Read.member(
										object,
										"gainFlow",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									gamma: Read.member(
										object,
										"gamma",
										SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
									),
									kappa: Read.member(
										object,
										"kappa",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									)
								}),
								false
							)
						)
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
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									ordinaryPerReceipt: Read.member(
										object,
										"ordinaryPerReceipt",
										SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
									),
									reason: Read.member(
										object,
										"reason",
										SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
									),
									ticker: Read.member(
										object,
										"ticker",
										SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
									)
								}),
								false
							)
						)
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
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									intensity: Read.member(
										object,
										"intensity",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									reason: Read.member(
										object,
										"reason",
										SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
									),
									ticker: Read.member(
										object,
										"ticker",
										SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
									)
								}),
								false
							)
						)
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
										Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
									),
									edition: Read.member(
										object,
										"edition",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									reason: Read.member(
										object,
										"reason",
										SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
									),
									shares: Read.member(
										object,
										"shares",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									ticker: Read.member(
										object,
										"ticker",
										SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
									)
								}),
								false
							)
						)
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
										SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
									),
									edition: Read.member(
										object,
										"edition",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									primaryTicker: Read.member(
										object,
										"primaryTicker",
										SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
									)
								}),
								false
							)
						)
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
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									edition: Read.member(
										object,
										"edition",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									enter: Read.member(
										object,
										"enter",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									persist: Read.member(
										object,
										"persist",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									rankWindow: Read.member(
										object,
										"rankWindow",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									size: Read.member(
										object,
										"size",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									stay: Read.member(
										object,
										"stay",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									)
								}),
								false
							)
						)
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
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									longTermAfter: Read.member(
										object,
										"longTermAfter",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									longTermHigh: Read.member(
										object,
										"longTermHigh",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									longTermLow: Read.member(
										object,
										"longTermLow",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									longTermTop: Read.member(
										object,
										"longTermTop",
										SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
									),
									lossOffset: Read.member(
										object,
										"lossOffset",
										SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
									),
									niit: Read.member(
										object,
										"niit",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									ordinary: Read.member(
										object,
										"ordinary",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									ordinaryTaxable: Read.member(
										object,
										"ordinaryTaxable",
										SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
									),
									safeHarbor: Read.member(
										object,
										"safeHarbor",
										SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
									),
									year: Read.member(
										object,
										"year",
										Read.allOf(Read.integer, [Read.maximum(2147483647), Read.minimum(-2147483648)])
									)
								}),
								false
							)
						)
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
										SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
									),
									edition: Read.member(
										object,
										"edition",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									intensity: Read.member(
										object,
										"intensity",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									price: Read.member(
										object,
										"price",
										SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
									),
									shares: Read.member(
										object,
										"shares",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									ticker: Read.member(
										object,
										"ticker",
										SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
									)
								}),
								false
							)
						)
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
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									maxMembershipChangesPerWeek: Read.member(
										object,
										"maxMembershipChangesPerWeek",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									maxSaleShare: Read.member(
										object,
										"maxSaleShare",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									maxSoldShare: Read.member(
										object,
										"maxSoldShare",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									maxSpread: Read.member(
										object,
										"maxSpread",
										SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
									),
									quoteFreshnessSeconds: Read.member(
										object,
										"quoteFreshnessSeconds",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									)
								}),
								false
							)
						)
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
										SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
									),
									concept: Read.member(
										object,
										"concept",
										SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma
									),
									edition: Read.member(
										object,
										"edition",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									)
								}),
								false
							)
						)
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
										SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
									),
									concepts: Read.member(
										object,
										"concepts",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									edition: Read.member(
										object,
										"edition",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									sentence: Read.member(
										object,
										"sentence",
										SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
									)
								}),
								false
							)
						)
					),
					recipients: Read.member(
						object,
						"recipients",
						Shared76cpercxgujv2nbwt64jeljcp5nrh2aofdnqr4gmd7khc733yciq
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
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									from: Read.member(
										object,
										"from",
										Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq
									),
									recipients: Read.member(
										object,
										"recipients",
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									)
								}),
								false
							)
						)
					),
					trading: Read.member(
						object,
						"trading",
						SharedT2zoxhxz2dwzugcs2didwgfawppcvw7g44o33gqvm6tpzcxk6viq
					)
				}),
				false
			)
		)
	}),
	false
)

export type ComponentsSchemasEditorEditionsUpsertPropertiesDataContentSchema = Read.TypeOf<
	typeof ComponentsSchemasEditorEditionsUpsertPropertiesDataContentSchema
>

export const ComponentsSchemasEditorEditionsUpsertPropertiesDataContentSchema = Read.object(
	(object) => ({
		after: Read.member(
			object,
			"after",
			Read.nullable(Read.allOf(Read.array(Read.anything), [Read.maxItems(0)]))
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
										Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
									),
									from: Read.member(
										object,
										"from",
										Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
									),
									made: Read.member(
										object,
										"made",
										Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
									),
									note: Read.member(
										object,
										"note",
										SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
									)
								}),
								false
							)
						)
					)
				}),
				false
			)
		)
	}),
	false
)

export type ComponentsSchemasEditorFactsUpsertPropertiesDataContentSchema = Read.TypeOf<
	typeof ComponentsSchemasEditorFactsUpsertPropertiesDataContentSchema
>

export const ComponentsSchemasEditorFactsUpsertPropertiesDataContentSchema = Read.object(
	(object) => ({
		after: Read.member(
			object,
			"after",
			Read.nullable(Read.allOf(Read.array(Read.anything), [Read.maxItems(0)]))
		),
		row: Read.member(
			object,
			"row",
			Read.object(
				(object) => ({
					carriedIn: Read.member(
						object,
						"carriedIn",
						SharedIfdnjnxteoiv6bv62j4n7zlh4ceu7hnt7xpuuyzjbigk4qnzocoa
					),
					dividends: Read.member(
						object,
						"dividends",
						SharedW246z7yirkygo42rvejiwqkykrdnpiknupqqkuvo6qzjfzguuvza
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
										SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
									),
									dollars: Read.member(
										object,
										"dollars",
										SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
									),
									ipo: Read.member(
										object,
										"ipo",
										Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
									),
									made: Read.member(
										object,
										"made",
										Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
									),
									ticker: Read.member(
										object,
										"ticker",
										SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
									)
								}),
								false
							)
						)
					),
					lastYearTax: Read.member(
						object,
						"lastYearTax",
						SharedW246z7yirkygo42rvejiwqkykrdnpiknupqqkuvo6qzjfzguuvza
					),
					realizedOutside: Read.member(
						object,
						"realizedOutside",
						SharedIfdnjnxteoiv6bv62j4n7zlh4ceu7hnt7xpuuyzjbigk4qnzocoa
					),
					roth: Read.member(
						object,
						"roth",
						SharedIbp6giw4m7pxhkklp274xrd7uwtdgvuknjt36ocuz55gaoul7boq
					),
					withheld: Read.member(
						object,
						"withheld",
						SharedW246z7yirkygo42rvejiwqkykrdnpiknupqqkuvo6qzjfzguuvza
					)
				}),
				false
			)
		)
	}),
	false
)

export type ComponentsSchemasEditorStateOutcomePropertiesDataContentSchema = Read.TypeOf<
	typeof ComponentsSchemasEditorStateOutcomePropertiesDataContentSchema
>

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
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Dividends: Read.member(
										object,
										"Dividends",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									IpoRequest: Read.member(
										object,
										"IpoRequest",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									LastYearTax: Read.member(
										object,
										"LastYearTax",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									RealizedOutside: Read.member(
										object,
										"RealizedOutside",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Roth: Read.member(
										object,
										"Roth",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									),
									Withheld: Read.member(
										object,
										"Withheld",
										SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
									)
								}),
								false
							)
						),
						reads: Read.member(
							object,
							"reads",
							Read.object(() => ({}), false)
						)
					}),
					false
				),
				SharedNobbqbx4akjnrmgfrgshari6kt6otj7ki26h3l52vruat6i5vuhq
			])
		)
	}),
	false
)

export type ComponentsSchemasSharedHfunqocxhfq4dhsmz4fs237ybf3sdywls2obaykjpzpxesisfy4aPropertiesDataContentSchema =
	Read.TypeOf<
		typeof ComponentsSchemasSharedHfunqocxhfq4dhsmz4fs237ybf3sdywls2obaykjpzpxesisfy4aPropertiesDataContentSchema
	>

export const ComponentsSchemasSharedHfunqocxhfq4dhsmz4fs237ybf3sdywls2obaykjpzpxesisfy4aPropertiesDataContentSchema =
	Read.object(
		(object) => ({
			error: Read.member(
				object,
				"error",
				Read.oneOf([
					SharedWycryyddna4jnnk4yxvszpbksrtngz6a63qtbgegzmp5nxlr4xwq,
					SharedNvhfceecsnygawyf3d7mgtzgfjxglqnwhvrwwnrar54itktotr4a,
					SharedE2cuntds4jfuy77l4mmtehwqfy5jlqltohdf5bcugmspxzzs6xua,
					Shared2zojiosd2klukdmc2773p4bqpt5sfrtc2md6wgbdvcy5op6tzgva,
					Shared64lu2veskqaxktah474nzxxioy7pjqxuxdaualqnbozscieeqvdq,
					SharedPwg5hrjtrrrbm4uvumlrz4uit3x5sqsthdyiabgy3j2nl52rie2a,
					SharedD3swpguzw4fs57t5h5622m6whwtziblsww4icwzdmena3cbh3kwq,
					SharedD2fveznstw2ynri2tr7ojhncaxjsdaqy3c4fc5kwennkpstcaaqq,
					SharedQbnov3mjni7sr32w73r4q7ponozzm5zq5rpftkbzo5iqpcc2qqka,
					SharedA3up4foocckkiha5arwcywfmigyocrc4nhgdvs4zjpc6labba7ha
				])
			)
		}),
		false
	)

export type ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema =
	Read.TypeOf<
		typeof ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema
	>

export const ComponentsSchemasSharedLcdnarzeqg2poog2z3jbj4xj4gzvbf2izagqqiq6pothdfzz2asaContentSchema =
	Read.object(() => ({}), false)

export type ComponentsSchemasSharedS6omudvelxrlwu7ri3zae6cyikrbd6c45wbo6z53idisv6icrbtaPropertiesDataContentSchema =
	Read.TypeOf<
		typeof ComponentsSchemasSharedS6omudvelxrlwu7ri3zae6cyikrbd6c45wbo6z53idisv6icrbtaPropertiesDataContentSchema
	>

export const ComponentsSchemasSharedS6omudvelxrlwu7ri3zae6cyikrbd6c45wbo6z53idisv6icrbtaPropertiesDataContentSchema =
	Read.object((object) => ({ key: Read.member(object, "key", Read.anything) }), false)

export type ComponentsSchemasSharedTgoyxzyxjhf3z6yq6n22tcfces7ohfl65fo75z5lpzim5i5fsunqPropertiesDataContentSchema =
	Read.TypeOf<
		typeof ComponentsSchemasSharedTgoyxzyxjhf3z6yq6n22tcfces7ohfl65fo75z5lpzim5i5fsunqPropertiesDataContentSchema
	>

export const ComponentsSchemasSharedTgoyxzyxjhf3z6yq6n22tcfces7ohfl65fo75z5lpzim5i5fsunqPropertiesDataContentSchema =
	Read.object(
		(object) => ({
			error: Read.member(
				object,
				"error",
				Read.oneOf([
					SharedWycryyddna4jnnk4yxvszpbksrtngz6a63qtbgegzmp5nxlr4xwq,
					SharedNvhfceecsnygawyf3d7mgtzgfjxglqnwhvrwwnrar54itktotr4a,
					SharedE2cuntds4jfuy77l4mmtehwqfy5jlqltohdf5bcugmspxzzs6xua,
					Shared2zojiosd2klukdmc2773p4bqpt5sfrtc2md6wgbdvcy5op6tzgva,
					Shared64lu2veskqaxktah474nzxxioy7pjqxuxdaualqnbozscieeqvdq,
					Read.object(
						(object) => ({
							_tag: Read.member(object, "_tag", Read.literal("outsideWorld")),
							message: Read.member(object, "message", Read.string),
							relation: Read.member(object, "relation", Read.string),
							retry: Read.member(object, "retry", Read.literal("never"))
						}),
						false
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
										false
									),
									Read.object(
										(object) => ({
											_tag: Read.member(object, "_tag", Read.literal("LockTableFull"))
										}),
										false
									),
									Read.object(
										(object) => ({
											_tag: Read.member(object, "_tag", Read.literal("LookupMoved")),
											relation: Read.member(object, "relation", Read.string)
										}),
										false
									),
									Read.object(
										(object) => ({
											_tag: Read.member(object, "_tag", Read.literal("PutTargetConflict")),
											relation: Read.member(object, "relation", Read.string)
										}),
										false
									),
									Read.object(
										(object) => ({
											_tag: Read.member(object, "_tag", Read.literal("UnseenOccupant")),
											constraint: Read.member(object, "constraint", Read.string),
											relation: Read.member(object, "relation", Read.string)
										}),
										false
									)
								])
							),
							retry: Read.member(object, "retry", Read.literal("safe"))
						}),
						false
					),
					SharedPwg5hrjtrrrbm4uvumlrz4uit3x5sqsthdyiabgy3j2nl52rie2a,
					SharedD3swpguzw4fs57t5h5622m6whwtziblsww4icwzdmena3cbh3kwq,
					SharedD2fveznstw2ynri2tr7ojhncaxjsdaqy3c4fc5kwennkpstcaaqq,
					SharedQbnov3mjni7sr32w73r4q7ponozzm5zq5rpftkbzo5iqpcc2qqka,
					Read.object(
						(object) => ({
							_tag: Read.member(object, "_tag", Read.literal("commitUnknown")),
							message: Read.member(object, "message", Read.string),
							retry: Read.member(object, "retry", Read.literal("never"))
						}),
						false
					),
					SharedA3up4foocckkiha5arwcywfmigyocrc4nhgdvs4zjpc6labba7ha
				])
			)
		}),
		false
	)

export type Paths1owner1editor1editPostParameters0Schema = Read.TypeOf<
	typeof Paths1owner1editor1editPostParameters0Schema
>

export const Paths1owner1editor1editPostParameters0Schema = Read.literal(
	"ed5e4172cda383e9d7fbc0204abda0e417dc17996e6f8dbdfb0ca276d1d9fabd"
)

export type Paths1owner1editor1editPostRequestBodyContentApplication1jsonSchema = Read.TypeOf<
	typeof Paths1owner1editor1editPostRequestBodyContentApplication1jsonSchema
>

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
									SharedBxpdeb7rqernteaxtmwn4qhimhxxqfvbw4ad27hovqsojtmqajna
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
													SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
												),
												edition: Read.member(
													object,
													"edition",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												of: Read.member(
													object,
													"of",
													SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
												)
											}),
											false
										)
									)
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
													SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
												),
												edition: Read.member(
													object,
													"edition",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												ticker: Read.member(
													object,
													"ticker",
													SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
												)
											}),
											false
										)
									)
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
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												carryDiscount: Read.member(
													object,
													"carryDiscount",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												cliffFrom: Read.member(
													object,
													"cliffFrom",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												covarianceWindow: Read.member(
													object,
													"covarianceWindow",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												edition: Read.member(
													object,
													"edition",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												gainFlow: Read.member(
													object,
													"gainFlow",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												gamma: Read.member(
													object,
													"gamma",
													SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
												),
												kappa: Read.member(
													object,
													"kappa",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												)
											}),
											false
										)
									)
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
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												ordinaryPerReceipt: Read.member(
													object,
													"ordinaryPerReceipt",
													SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
												),
												reason: Read.member(
													object,
													"reason",
													SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
												),
												ticker: Read.member(
													object,
													"ticker",
													SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
												)
											}),
											false
										)
									)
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
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												from: Read.member(
													object,
													"from",
													Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
												),
												made: Read.member(
													object,
													"made",
													Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
												),
												note: Read.member(
													object,
													"note",
													SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
												)
											}),
											false
										)
									)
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
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												intensity: Read.member(
													object,
													"intensity",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												reason: Read.member(
													object,
													"reason",
													SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
												),
												ticker: Read.member(
													object,
													"ticker",
													SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
												)
											}),
											false
										)
									)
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
													Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
												),
												edition: Read.member(
													object,
													"edition",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												reason: Read.member(
													object,
													"reason",
													SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
												),
												shares: Read.member(
													object,
													"shares",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												ticker: Read.member(
													object,
													"ticker",
													SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
												)
											}),
											false
										)
									)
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
													SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
												),
												edition: Read.member(
													object,
													"edition",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												primaryTicker: Read.member(
													object,
													"primaryTicker",
													SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
												)
											}),
											false
										)
									)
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
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												edition: Read.member(
													object,
													"edition",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												enter: Read.member(
													object,
													"enter",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												persist: Read.member(
													object,
													"persist",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												rankWindow: Read.member(
													object,
													"rankWindow",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												size: Read.member(
													object,
													"size",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												stay: Read.member(
													object,
													"stay",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												)
											}),
											false
										)
									)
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
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												longTermAfter: Read.member(
													object,
													"longTermAfter",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												longTermHigh: Read.member(
													object,
													"longTermHigh",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												longTermLow: Read.member(
													object,
													"longTermLow",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												longTermTop: Read.member(
													object,
													"longTermTop",
													SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
												),
												lossOffset: Read.member(
													object,
													"lossOffset",
													SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
												),
												niit: Read.member(
													object,
													"niit",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												ordinary: Read.member(
													object,
													"ordinary",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												ordinaryTaxable: Read.member(
													object,
													"ordinaryTaxable",
													SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
												),
												safeHarbor: Read.member(
													object,
													"safeHarbor",
													SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
												),
												year: Read.member(
													object,
													"year",
													Read.allOf(Read.integer, [
														Read.maximum(2147483647),
														Read.minimum(-2147483648)
													])
												)
											}),
											false
										)
									)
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
													SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
												),
												edition: Read.member(
													object,
													"edition",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												intensity: Read.member(
													object,
													"intensity",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												price: Read.member(
													object,
													"price",
													SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
												),
												shares: Read.member(
													object,
													"shares",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												ticker: Read.member(
													object,
													"ticker",
													SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
												)
											}),
											false
										)
									)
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
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												maxMembershipChangesPerWeek: Read.member(
													object,
													"maxMembershipChangesPerWeek",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												maxSaleShare: Read.member(
													object,
													"maxSaleShare",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												maxSoldShare: Read.member(
													object,
													"maxSoldShare",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												maxSpread: Read.member(
													object,
													"maxSpread",
													SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
												),
												quoteFreshnessSeconds: Read.member(
													object,
													"quoteFreshnessSeconds",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												)
											}),
											false
										)
									)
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
													SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
												),
												concept: Read.member(
													object,
													"concept",
													SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma
												),
												edition: Read.member(
													object,
													"edition",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												)
											}),
											false
										)
									)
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
													SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
												),
												edition: Read.member(
													object,
													"edition",
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												sentence: Read.member(
													object,
													"sentence",
													SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
												)
											}),
											false
										)
									)
								),
								Recipient: Read.member(
									object,
									"Recipient",
									Shared76cpercxgujv2nbwt64jeljcp5nrh2aofdnqr4gmd7khc733yciq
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
													Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
												),
												from: Read.member(
													object,
													"from",
													Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq
												)
											}),
											false
										)
									)
								),
								Trading: Read.member(
									object,
									"Trading",
									SharedT2zoxhxz2dwzugcs2didwgfawppcvw7g44o33gqvm6tpzcxk6viq
								)
							}),
							false
						)
					)
				}),
				false
			)
		),
		params: Read.member(
			object,
			"params",
			Read.object(() => ({}), false)
		)
	}),
	false
)

export type Paths1owner1editor1editionPostParameters0Schema = Read.TypeOf<
	typeof Paths1owner1editor1editionPostParameters0Schema
>

export const Paths1owner1editor1editionPostParameters0Schema = Read.literal(
	"0b2748fa34c9d487889ef7151ff36152d285f1ea74f6692fbadfe1f80f0aea6a"
)

export type Paths1owner1editor1editionPostRequestBodyContentApplication1jsonSchema = Read.TypeOf<
	typeof Paths1owner1editor1editionPostRequestBodyContentApplication1jsonSchema
>

export const Paths1owner1editor1editionPostRequestBodyContentApplication1jsonSchema = Read.object(
	(object) => ({
		facts: Read.member(
			object,
			"facts",
			Read.object(() => ({}), false)
		),
		params: Read.member(
			object,
			"params",
			Read.object(
				(object) => ({
					"alerts.edition": Read.member(
						object,
						"alerts.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"aliases.edition": Read.member(
						object,
						"aliases.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"candidates.edition": Read.member(
						object,
						"candidates.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"decision.edition": Read.member(
						object,
						"decision.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"depositaries.edition": Read.member(
						object,
						"depositaries.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"handIntensities.edition": Read.member(
						object,
						"handIntensities.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"handShares.edition": Read.member(
						object,
						"handShares.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"identities.edition": Read.member(
						object,
						"identities.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"indexRule.edition": Read.member(
						object,
						"indexRule.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"laws.edition": Read.member(
						object,
						"laws.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"listings.edition": Read.member(
						object,
						"listings.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"operations.edition": Read.member(
						object,
						"operations.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"rdConcepts.edition": Read.member(
						object,
						"rdConcepts.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"rdOverrides.edition": Read.member(
						object,
						"rdOverrides.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"recipients.edition": Read.member(
						object,
						"recipients.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"sender.edition": Read.member(
						object,
						"sender.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					),
					"trading.edition": Read.member(
						object,
						"trading.edition",
						Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
					)
				}),
				false
			)
		)
	}),
	false
)

export type Paths1owner1editor1editionsPostParameters0Schema = Read.TypeOf<
	typeof Paths1owner1editor1editionsPostParameters0Schema
>

export const Paths1owner1editor1editionsPostParameters0Schema = Read.literal(
	"24c2e93397d99f6dc35746bc87030e1ae31d50a024aa3232c97abf644d9d6a4e"
)

export type Paths1owner1editor1factsPostParameters0Schema = Read.TypeOf<
	typeof Paths1owner1editor1factsPostParameters0Schema
>

export const Paths1owner1editor1factsPostParameters0Schema = Read.literal(
	"954ce00678a7012b566b1c8144b95ddeddca7d2acc35a61418e7f66601d393f8"
)

export type Paths1owner1editor1statePostParameters0Schema = Read.TypeOf<
	typeof Paths1owner1editor1statePostParameters0Schema
>

export const Paths1owner1editor1statePostParameters0Schema = Read.literal(
	"9cf3cfb6cdcdac2dd38f74b3721f2c15a4a050bf857ddd4b18f77335f51271cc"
)

export type Paths1owner1editor1statePostRequestBodyContentApplication1jsonSchema = Read.TypeOf<
	typeof Paths1owner1editor1statePostRequestBodyContentApplication1jsonSchema
>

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
									SharedSrln373drsa7bvaupfqb4vcalwexearvn375lzpjjhdu54ajxpmq
								),
								Dividends: Read.member(
									object,
									"Dividends",
									SharedAyqrvcaubs6dpsjk5553dssw7ual65v7sedwsgoqlxye6tjqsldq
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
													SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
												),
												dollars: Read.member(
													object,
													"dollars",
													SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
												),
												ipo: Read.member(
													object,
													"ipo",
													Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
												),
												made: Read.member(
													object,
													"made",
													Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
												),
												ticker: Read.member(
													object,
													"ticker",
													SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
												)
											}),
											false
										)
									)
								),
								LastYearTax: Read.member(
									object,
									"LastYearTax",
									SharedAyqrvcaubs6dpsjk5553dssw7ual65v7sedwsgoqlxye6tjqsldq
								),
								RealizedOutside: Read.member(
									object,
									"RealizedOutside",
									SharedSrln373drsa7bvaupfqb4vcalwexearvn375lzpjjhdu54ajxpmq
								),
								Roth: Read.member(
									object,
									"Roth",
									SharedIbp6giw4m7pxhkklp274xrd7uwtdgvuknjt36ocuz55gaoul7boq
								),
								Withheld: Read.member(
									object,
									"Withheld",
									SharedAyqrvcaubs6dpsjk5553dssw7ual65v7sedwsgoqlxye6tjqsldq
								)
							}),
							false
						)
					)
				}),
				false
			)
		),
		params: Read.member(
			object,
			"params",
			Read.object(() => ({}), false)
		)
	}),
	false
)

export type Shared23kygnamf5tar2vy62sfmarraqi7dex5id5n6qkkpwnfe6yutkqq = Read.TypeOf<
	typeof Shared23kygnamf5tar2vy62sfmarraqi7dex5id5n6qkkpwnfe6yutkqq
>

export const Shared23kygnamf5tar2vy62sfmarraqi7dex5id5n6qkkpwnfe6yutkqq = Read.object(
	(object) => ({
		cik: Read.optionalMember(
			object,
			"cik",
			SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
		),
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		of: Read.optionalMember(
			object,
			"of",
			SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
		)
	}),
	false
)

export type Shared2lq6fs6ostj2pa2tcucy54bgrbwfoui5u5xmg3leutdqaklwnowq = Read.TypeOf<
	typeof Shared2lq6fs6ostj2pa2tcucy54bgrbwfoui5u5xmg3leutdqaklwnowq
>

export const Shared2lq6fs6ostj2pa2tcucy54bgrbwfoui5u5xmg3leutdqaklwnowq = Read.object(
	(object) => ({
		asOf: Read.optionalMember(
			object,
			"asOf",
			Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
		),
		character: Read.optionalMember(object, "character", Read.enumeration(["short", "long"])),
		dollars: Read.optionalMember(
			object,
			"dollars",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		),
		year: Read.optionalMember(
			object,
			"year",
			Read.allOf(Read.integer, [Read.maximum(2147483647), Read.minimum(-2147483648)])
		)
	}),
	false
)

export type Shared2yg2l6pm62wjbf35hamow6qvy7rgeortezwdlrjxmj5ybsd5mk4a = Read.TypeOf<
	typeof Shared2yg2l6pm62wjbf35hamow6qvy7rgeortezwdlrjxmj5ybsd5mk4a
>

export const Shared2yg2l6pm62wjbf35hamow6qvy7rgeortezwdlrjxmj5ybsd5mk4a = Read.object(
	(object) => ({
		cik: Read.optionalMember(
			object,
			"cik",
			SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
		),
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		primaryTicker: Read.optionalMember(
			object,
			"primaryTicker",
			SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
		)
	}),
	false
)

export type Shared2zojiosd2klukdmc2773p4bqpt5sfrtc2md6wgbdvcy5op6tzgva = Read.TypeOf<
	typeof Shared2zojiosd2klukdmc2773p4bqpt5sfrtc2md6wgbdvcy5op6tzgva
>

export const Shared2zojiosd2klukdmc2773p4bqpt5sfrtc2md6wgbdvcy5op6tzgva = Read.object(
	(object) => ({
		_tag: Read.member(object, "_tag", Read.literal("tokenRefused")),
		message: Read.member(object, "message", Read.string),
		retry: Read.member(object, "retry", Read.literal("never"))
	}),
	false
)

export type Shared4eou6k65d4nqxdneevzyiuoqrvxtaxj5fb2xfyhe77jq4oxhczmq = Read.TypeOf<
	typeof Shared4eou6k65d4nqxdneevzyiuoqrvxtaxj5fb2xfyhe77jq4oxhczmq
>

export const Shared4eou6k65d4nqxdneevzyiuoqrvxtaxj5fb2xfyhe77jq4oxhczmq = Read.object(
	(object) => ({
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		longTermAfter: Read.optionalMember(
			object,
			"longTermAfter",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		longTermHigh: Read.optionalMember(
			object,
			"longTermHigh",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		longTermLow: Read.optionalMember(
			object,
			"longTermLow",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		longTermTop: Read.optionalMember(
			object,
			"longTermTop",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		),
		lossOffset: Read.optionalMember(
			object,
			"lossOffset",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		),
		niit: Read.optionalMember(
			object,
			"niit",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		ordinary: Read.optionalMember(
			object,
			"ordinary",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		ordinaryTaxable: Read.optionalMember(
			object,
			"ordinaryTaxable",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		),
		safeHarbor: Read.optionalMember(
			object,
			"safeHarbor",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		),
		year: Read.optionalMember(
			object,
			"year",
			Read.allOf(Read.integer, [Read.maximum(2147483647), Read.minimum(-2147483648)])
		)
	}),
	false
)

export type Shared5f2hfai5cirwxv44pm5dsvrisgeepeoizcx4a5fjja52sc3crvkq = Read.TypeOf<
	typeof Shared5f2hfai5cirwxv44pm5dsvrisgeepeoizcx4a5fjja52sc3crvkq
>

export const Shared5f2hfai5cirwxv44pm5dsvrisgeepeoizcx4a5fjja52sc3crvkq = Read.object(
	(object) => ({
		cik: Read.optionalMember(
			object,
			"cik",
			SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
		),
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		intensity: Read.optionalMember(
			object,
			"intensity",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		price: Read.optionalMember(
			object,
			"price",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		),
		shares: Read.optionalMember(
			object,
			"shares",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		ticker: Read.optionalMember(
			object,
			"ticker",
			SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
		)
	}),
	false
)

export type Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa = Read.TypeOf<
	typeof Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
>

export const Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa = Read.string

export type Shared64lu2veskqaxktah474nzxxioy7pjqxuxdaualqnbozscieeqvdq = Read.TypeOf<
	typeof Shared64lu2veskqaxktah474nzxxioy7pjqxuxdaualqnbozscieeqvdq
>

export const Shared64lu2veskqaxktah474nzxxioy7pjqxuxdaualqnbozscieeqvdq = Read.object(
	(object) => ({
		_tag: Read.member(object, "_tag", Read.literal("refused")),
		message: Read.member(object, "message", Read.string),
		refused: Read.member(
			object,
			"refused",
			Read.object(
				(object) => ({
					kind: Read.member(object, "kind", Read.enumeration(["every", "first", "some", "above"])),
					laws: Read.member(
						object,
						"laws",
						Read.allOf(
							Read.array(
								Read.object(
									(object) => ({
										by: Read.member(object, "by", Read.members),
										id: Read.member(object, "id", Read.string),
										law: Read.member(object, "law", Read.members)
									}),
									false
								)
							),
							[Read.minItems(1)]
						)
					),
					own: Read.optionalMember(object, "own", Read.enumeration(["every", "none", "unjudged"]))
				}),
				false
			)
		),
		retry: Read.member(object, "retry", Read.literal("never")),
		witness: Read.member(
			object,
			"witness",
			Read.oneOf([
				Read.object(
					(object) => ({ kind: Read.member(object, "kind", Read.literal("unreported")) }),
					false
				),
				Read.object(
					(object) => ({ kind: Read.member(object, "kind", Read.literal("unreproduced")) }),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Alerts")),
						values: Read.member(
							object,
							"values",
							SharedOz4ltz6k5z5lvpu7rl4cz27r4b4ddzphqxwg4fi6spkr4urgropa
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Alias")),
						values: Read.member(
							object,
							"values",
							Shared23kygnamf5tar2vy62sfmarraqi7dex5id5n6qkkpwnfe6yutkqq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Candidate")),
						values: Read.member(
							object,
							"values",
							SharedKytbvonrgqssn57soiqxcage4kb2o4kdgdolfbe7bwdvxrnstkvq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("CarriedIn")),
						values: Read.member(
							object,
							"values",
							Shared2lq6fs6ostj2pa2tcucy54bgrbwfoui5u5xmg3leutdqaklwnowq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Decision")),
						values: Read.member(
							object,
							"values",
							SharedMidtv2f7mdpfdnnew4ljkgguedsf5vkqpx2oculkvkpj57rowv5a
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Depositary")),
						values: Read.member(
							object,
							"values",
							SharedMkyto47bl7gwekrhwevi6636gkbtgqo55jzkfndetx5dynsnl3qa
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Dividends")),
						values: Read.member(
							object,
							"values",
							SharedGpq4ycxrqpsqjass4rpqrfvsk7xzl44fpd6ziciz4swet5rhgapq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Edition")),
						values: Read.member(
							object,
							"values",
							SharedLovvihp6avc2oxehrcxkhoz6kcujp55dy4bwh7o5giqssnf5o7gq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("HandIntensity")),
						values: Read.member(
							object,
							"values",
							SharedZfara5x4hsykrkqilp4ifyfny4uq727v2hge4ofeqd2fd5u4crtq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("HandShares")),
						values: Read.member(
							object,
							"values",
							SharedZbqzgmwgcq2g2nocu6pw63qph4ch6lslkfrsodwv2xpf2nsa3maq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Identity")),
						values: Read.member(
							object,
							"values",
							Shared2yg2l6pm62wjbf35hamow6qvy7rgeortezwdlrjxmj5ybsd5mk4a
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("IndexRule")),
						values: Read.member(
							object,
							"values",
							SharedU4jaxq7bz4b22ex7a5ijfnh7yw5zad5ldbf7o7fnodwi5b7rzhqa
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("IpoRequest")),
						values: Read.member(
							object,
							"values",
							SharedKaxmaxuc23dfcjghuqsnu4crybcbw764sefxmjdv3mqweeoxitrq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("LastYearTax")),
						values: Read.member(
							object,
							"values",
							SharedGpq4ycxrqpsqjass4rpqrfvsk7xzl44fpd6ziciz4swet5rhgapq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Law")),
						values: Read.member(
							object,
							"values",
							Shared4eou6k65d4nqxdneevzyiuoqrvxtaxj5fb2xfyhe77jq4oxhczmq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Listing")),
						values: Read.member(
							object,
							"values",
							Shared5f2hfai5cirwxv44pm5dsvrisgeepeoizcx4a5fjja52sc3crvkq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Operations")),
						values: Read.member(
							object,
							"values",
							SharedDxcux5bmlz5au7lruu5ki4yeuablavig5q4bqyvlkrowdy5cdzcq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("RdConcept")),
						values: Read.member(
							object,
							"values",
							SharedZigjtkuhqim5ty6nc6c2tmr2autojqenphfwrlao54z4xl6hw2oa
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("RdOverride")),
						values: Read.member(
							object,
							"values",
							SharedBzoml6fisxrpjlii6ixurz3r5py2cgztaqsmsz4zdxvcekkrsvjq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("RealizedOutside")),
						values: Read.member(
							object,
							"values",
							Shared2lq6fs6ostj2pa2tcucy54bgrbwfoui5u5xmg3leutdqaklwnowq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Recipient")),
						values: Read.member(
							object,
							"values",
							SharedA6ibch6n6lxdrqbbnexnjr7pjftmtwsl46wnvvpzbjlzxfkpyrpa
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Roth")),
						values: Read.member(
							object,
							"values",
							SharedH7dprjiss5peqfbhrlcuf4qycmnjjetikhjxki3viz3opwia7nma
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Sender")),
						values: Read.member(
							object,
							"values",
							SharedK5cclqidvn4bno7k3jtfkqnfkis6l5zsba2xamf6mjyy5q7ndm7q
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Trading")),
						values: Read.member(
							object,
							"values",
							SharedRe56zzcno5xvhi4vf4mzfdzfs5d25waksygnsqlbu6drrmpgvtwq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						kind: Read.member(object, "kind", Read.literal("key")),
						relation: Read.member(object, "relation", Read.literal("Withheld")),
						values: Read.member(
							object,
							"values",
							SharedGpq4ycxrqpsqjass4rpqrfvsk7xzl44fpd6ziciz4swet5rhgapq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									slippageCeiling: Read.optionalMember(
										object,
										"slippageCeiling",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Alerts")),
						values: Read.member(
							object,
							"values",
							SharedOz4ltz6k5z5lvpu7rl4cz27r4b4ddzphqxwg4fi6spkr4urgropa
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									edition: Read.optionalMember(
										object,
										"edition",
										Read.enumeration(["clock", "place", "call"])
									),
									of: Read.optionalMember(
										object,
										"of",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Alias")),
						values: Read.member(
							object,
							"values",
							Shared23kygnamf5tar2vy62sfmarraqi7dex5id5n6qkkpwnfe6yutkqq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									edition: Read.optionalMember(
										object,
										"edition",
										Read.enumeration(["clock", "place", "call"])
									),
									ticker: Read.optionalMember(
										object,
										"ticker",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Candidate")),
						values: Read.member(
							object,
							"values",
							SharedKytbvonrgqssn57soiqxcage4kb2o4kdgdolfbe7bwdvxrnstkvq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						drawn: Read.member(
							object,
							"drawn",
							SharedAvszflmzuctja72fhwugn75sqctgmoycmejgxqgccu3we6lquqsa
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("CarriedIn")),
						values: Read.member(
							object,
							"values",
							Shared2lq6fs6ostj2pa2tcucy54bgrbwfoui5u5xmg3leutdqaklwnowq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									carryDiscount: Read.optionalMember(
										object,
										"carryDiscount",
										Read.enumeration(["clock", "place", "call"])
									),
									cliffFrom: Read.optionalMember(
										object,
										"cliffFrom",
										Read.enumeration(["clock", "place", "call"])
									),
									covarianceWindow: Read.optionalMember(
										object,
										"covarianceWindow",
										Read.enumeration(["clock", "place", "call"])
									),
									edition: Read.optionalMember(
										object,
										"edition",
										Read.enumeration(["clock", "place", "call"])
									),
									gainFlow: Read.optionalMember(
										object,
										"gainFlow",
										Read.enumeration(["clock", "place", "call"])
									),
									gamma: Read.optionalMember(
										object,
										"gamma",
										Read.enumeration(["clock", "place", "call"])
									),
									kappa: Read.optionalMember(
										object,
										"kappa",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Decision")),
						values: Read.member(
							object,
							"values",
							SharedMidtv2f7mdpfdnnew4ljkgguedsf5vkqpx2oculkvkpj57rowv5a
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									ordinaryPerReceipt: Read.optionalMember(
										object,
										"ordinaryPerReceipt",
										Read.enumeration(["clock", "place", "call"])
									),
									reason: Read.optionalMember(
										object,
										"reason",
										Read.enumeration(["clock", "place", "call"])
									),
									ticker: Read.optionalMember(
										object,
										"ticker",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Depositary")),
						values: Read.member(
							object,
							"values",
							SharedMkyto47bl7gwekrhwevi6636gkbtgqo55jzkfndetx5dynsnl3qa
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						drawn: Read.member(
							object,
							"drawn",
							SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Dividends")),
						values: Read.member(
							object,
							"values",
							SharedGpq4ycxrqpsqjass4rpqrfvsk7xzl44fpd6ziciz4swet5rhgapq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									from: Read.optionalMember(
										object,
										"from",
										Read.enumeration(["clock", "place", "call"])
									),
									made: Read.optionalMember(
										object,
										"made",
										Read.enumeration(["clock", "place", "call"])
									),
									note: Read.optionalMember(
										object,
										"note",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Edition")),
						values: Read.member(
							object,
							"values",
							SharedLovvihp6avc2oxehrcxkhoz6kcujp55dy4bwh7o5giqssnf5o7gq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									intensity: Read.optionalMember(
										object,
										"intensity",
										Read.enumeration(["clock", "place", "call"])
									),
									reason: Read.optionalMember(
										object,
										"reason",
										Read.enumeration(["clock", "place", "call"])
									),
									ticker: Read.optionalMember(
										object,
										"ticker",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("HandIntensity")),
						values: Read.member(
							object,
							"values",
							SharedZfara5x4hsykrkqilp4ifyfny4uq727v2hge4ofeqd2fd5u4crtq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									edition: Read.optionalMember(
										object,
										"edition",
										Read.enumeration(["clock", "place", "call"])
									),
									reason: Read.optionalMember(
										object,
										"reason",
										Read.enumeration(["clock", "place", "call"])
									),
									shares: Read.optionalMember(
										object,
										"shares",
										Read.enumeration(["clock", "place", "call"])
									),
									ticker: Read.optionalMember(
										object,
										"ticker",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("HandShares")),
						values: Read.member(
							object,
							"values",
							SharedZbqzgmwgcq2g2nocu6pw63qph4ch6lslkfrsodwv2xpf2nsa3maq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									edition: Read.optionalMember(
										object,
										"edition",
										Read.enumeration(["clock", "place", "call"])
									),
									primaryTicker: Read.optionalMember(
										object,
										"primaryTicker",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Identity")),
						values: Read.member(
							object,
							"values",
							Shared2yg2l6pm62wjbf35hamow6qvy7rgeortezwdlrjxmj5ybsd5mk4a
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									edition: Read.optionalMember(
										object,
										"edition",
										Read.enumeration(["clock", "place", "call"])
									),
									enter: Read.optionalMember(
										object,
										"enter",
										Read.enumeration(["clock", "place", "call"])
									),
									persist: Read.optionalMember(
										object,
										"persist",
										Read.enumeration(["clock", "place", "call"])
									),
									rankWindow: Read.optionalMember(
										object,
										"rankWindow",
										Read.enumeration(["clock", "place", "call"])
									),
									size: Read.optionalMember(
										object,
										"size",
										Read.enumeration(["clock", "place", "call"])
									),
									stay: Read.optionalMember(
										object,
										"stay",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("IndexRule")),
						values: Read.member(
							object,
							"values",
							SharedU4jaxq7bz4b22ex7a5ijfnh7yw5zad5ldbf7o7fnodwi5b7rzhqa
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									dollars: Read.optionalMember(
										object,
										"dollars",
										Read.enumeration(["clock", "place", "call"])
									),
									ipo: Read.optionalMember(
										object,
										"ipo",
										Read.enumeration(["clock", "place", "call"])
									),
									made: Read.optionalMember(
										object,
										"made",
										Read.enumeration(["clock", "place", "call"])
									),
									ticker: Read.optionalMember(
										object,
										"ticker",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("IpoRequest")),
						values: Read.member(
							object,
							"values",
							SharedKaxmaxuc23dfcjghuqsnu4crybcbw764sefxmjdv3mqweeoxitrq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						drawn: Read.member(
							object,
							"drawn",
							SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("LastYearTax")),
						values: Read.member(
							object,
							"values",
							SharedGpq4ycxrqpsqjass4rpqrfvsk7xzl44fpd6ziciz4swet5rhgapq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									longTermAfter: Read.optionalMember(
										object,
										"longTermAfter",
										Read.enumeration(["clock", "place", "call"])
									),
									longTermHigh: Read.optionalMember(
										object,
										"longTermHigh",
										Read.enumeration(["clock", "place", "call"])
									),
									longTermLow: Read.optionalMember(
										object,
										"longTermLow",
										Read.enumeration(["clock", "place", "call"])
									),
									longTermTop: Read.optionalMember(
										object,
										"longTermTop",
										Read.enumeration(["clock", "place", "call"])
									),
									lossOffset: Read.optionalMember(
										object,
										"lossOffset",
										Read.enumeration(["clock", "place", "call"])
									),
									niit: Read.optionalMember(
										object,
										"niit",
										Read.enumeration(["clock", "place", "call"])
									),
									ordinary: Read.optionalMember(
										object,
										"ordinary",
										Read.enumeration(["clock", "place", "call"])
									),
									ordinaryTaxable: Read.optionalMember(
										object,
										"ordinaryTaxable",
										Read.enumeration(["clock", "place", "call"])
									),
									safeHarbor: Read.optionalMember(
										object,
										"safeHarbor",
										Read.enumeration(["clock", "place", "call"])
									),
									year: Read.optionalMember(
										object,
										"year",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Law")),
						values: Read.member(
							object,
							"values",
							Shared4eou6k65d4nqxdneevzyiuoqrvxtaxj5fb2xfyhe77jq4oxhczmq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									edition: Read.optionalMember(
										object,
										"edition",
										Read.enumeration(["clock", "place", "call"])
									),
									intensity: Read.optionalMember(
										object,
										"intensity",
										Read.enumeration(["clock", "place", "call"])
									),
									price: Read.optionalMember(
										object,
										"price",
										Read.enumeration(["clock", "place", "call"])
									),
									shares: Read.optionalMember(
										object,
										"shares",
										Read.enumeration(["clock", "place", "call"])
									),
									ticker: Read.optionalMember(
										object,
										"ticker",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Listing")),
						values: Read.member(
							object,
							"values",
							Shared5f2hfai5cirwxv44pm5dsvrisgeepeoizcx4a5fjja52sc3crvkq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									maxMembershipChangesPerWeek: Read.optionalMember(
										object,
										"maxMembershipChangesPerWeek",
										Read.enumeration(["clock", "place", "call"])
									),
									maxSaleShare: Read.optionalMember(
										object,
										"maxSaleShare",
										Read.enumeration(["clock", "place", "call"])
									),
									maxSoldShare: Read.optionalMember(
										object,
										"maxSoldShare",
										Read.enumeration(["clock", "place", "call"])
									),
									maxSpread: Read.optionalMember(
										object,
										"maxSpread",
										Read.enumeration(["clock", "place", "call"])
									),
									quoteFreshnessSeconds: Read.optionalMember(
										object,
										"quoteFreshnessSeconds",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Operations")),
						values: Read.member(
							object,
							"values",
							SharedDxcux5bmlz5au7lruu5ki4yeuablavig5q4bqyvlkrowdy5cdzcq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									concept: Read.optionalMember(
										object,
										"concept",
										Read.enumeration(["clock", "place", "call"])
									),
									edition: Read.optionalMember(
										object,
										"edition",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("RdConcept")),
						values: Read.member(
							object,
							"values",
							SharedZigjtkuhqim5ty6nc6c2tmr2autojqenphfwrlao54z4xl6hw2oa
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									concepts: Read.optionalMember(
										object,
										"concepts",
										Read.enumeration(["clock", "place", "call"])
									),
									edition: Read.optionalMember(
										object,
										"edition",
										Read.enumeration(["clock", "place", "call"])
									),
									sentence: Read.optionalMember(
										object,
										"sentence",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("RdOverride")),
						values: Read.member(
							object,
							"values",
							SharedBzoml6fisxrpjlii6ixurz3r5py2cgztaqsmsz4zdxvcekkrsvjq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						drawn: Read.member(
							object,
							"drawn",
							SharedAvszflmzuctja72fhwugn75sqctgmoycmejgxqgccu3we6lquqsa
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("RealizedOutside")),
						values: Read.member(
							object,
							"values",
							Shared2lq6fs6ostj2pa2tcucy54bgrbwfoui5u5xmg3leutdqaklwnowq
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									to: Read.optionalMember(
										object,
										"to",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Recipient")),
						values: Read.member(
							object,
							"values",
							SharedA6ibch6n6lxdrqbbnexnjr7pjftmtwsl46wnvvpzbjlzxfkpyrpa
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									dollars: Read.optionalMember(
										object,
										"dollars",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Roth")),
						values: Read.member(
							object,
							"values",
							SharedH7dprjiss5peqfbhrlcuf4qycmnjjetikhjxki3viz3opwia7nma
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									from: Read.optionalMember(
										object,
										"from",
										Read.enumeration(["clock", "place", "call"])
									),
									recipients: Read.optionalMember(
										object,
										"recipients",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Sender")),
						values: Read.member(
							object,
							"values",
							SharedK5cclqidvn4bno7k3jtfkqnfkis6l5zsba2xamf6mjyy5q7ndm7q
						)
					}),
					false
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
										Read.enumeration(["clock", "place", "call"])
									),
									live: Read.optionalMember(
										object,
										"live",
										Read.enumeration(["clock", "place", "call"])
									)
								}),
								false
							)
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Trading")),
						values: Read.member(
							object,
							"values",
							SharedRe56zzcno5xvhi4vf4mzfdzfs5d25waksygnsqlbu6drrmpgvtwq
						)
					}),
					false
				),
				Read.object(
					(object) => ({
						drawn: Read.member(
							object,
							"drawn",
							SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq
						),
						kind: Read.member(object, "kind", Read.literal("drawn")),
						relation: Read.member(object, "relation", Read.literal("Withheld")),
						values: Read.member(
							object,
							"values",
							SharedGpq4ycxrqpsqjass4rpqrfvsk7xzl44fpd6ziciz4swet5rhgapq
						)
					}),
					false
				)
			])
		)
	}),
	false
)

export type Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda = Read.TypeOf<
	typeof Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
>

export const Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda = Read.string

export type Shared76cpercxgujv2nbwt64jeljcp5nrh2aofdnqr4gmd7khc733yciq = Read.TypeOf<
	typeof Shared76cpercxgujv2nbwt64jeljcp5nrh2aofdnqr4gmd7khc733yciq
>

export const Shared76cpercxgujv2nbwt64jeljcp5nrh2aofdnqr4gmd7khc733yciq = Read.array(
	Read.object(
		(object) => ({
			edition: Read.member(
				object,
				"edition",
				Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
			),
			to: Read.member(object, "to", Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq)
		}),
		false
	)
)

export type Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq = Read.TypeOf<
	typeof Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq
>

export const Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq = Read.allOf(Read.string, [
	Read.maxLength(320)
])

export type SharedA3up4foocckkiha5arwcywfmigyocrc4nhgdvs4zjpc6labba7ha = Read.TypeOf<
	typeof SharedA3up4foocckkiha5arwcywfmigyocrc4nhgdvs4zjpc6labba7ha
>

export const SharedA3up4foocckkiha5arwcywfmigyocrc4nhgdvs4zjpc6labba7ha = Read.object(
	(object) => ({
		_tag: Read.member(object, "_tag", Read.literal("failed")),
		message: Read.member(object, "message", Read.string),
		retry: Read.member(object, "retry", Read.literal("never"))
	}),
	false
)

export type SharedA6ibch6n6lxdrqbbnexnjr7pjftmtwsl46wnvvpzbjlzxfkpyrpa = Read.TypeOf<
	typeof SharedA6ibch6n6lxdrqbbnexnjr7pjftmtwsl46wnvvpzbjlzxfkpyrpa
>

export const SharedA6ibch6n6lxdrqbbnexnjr7pjftmtwsl46wnvvpzbjlzxfkpyrpa = Read.object(
	(object) => ({
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		to: Read.optionalMember(
			object,
			"to",
			Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq
		)
	}),
	false
)

export type SharedAvszflmzuctja72fhwugn75sqctgmoycmejgxqgccu3we6lquqsa = Read.TypeOf<
	typeof SharedAvszflmzuctja72fhwugn75sqctgmoycmejgxqgccu3we6lquqsa
>

export const SharedAvszflmzuctja72fhwugn75sqctgmoycmejgxqgccu3we6lquqsa = Read.object(
	(object) => ({
		asOf: Read.optionalMember(object, "asOf", Read.enumeration(["clock", "place", "call"])),
		character: Read.optionalMember(
			object,
			"character",
			Read.enumeration(["clock", "place", "call"])
		),
		dollars: Read.optionalMember(object, "dollars", Read.enumeration(["clock", "place", "call"])),
		year: Read.optionalMember(object, "year", Read.enumeration(["clock", "place", "call"]))
	}),
	false
)

export type SharedAyqrvcaubs6dpsjk5553dssw7ual65v7sedwsgoqlxye6tjqsldq = Read.TypeOf<
	typeof SharedAyqrvcaubs6dpsjk5553dssw7ual65v7sedwsgoqlxye6tjqsldq
>

export const SharedAyqrvcaubs6dpsjk5553dssw7ual65v7sedwsgoqlxye6tjqsldq = Read.array(
	Read.object(
		(object) => ({
			asOf: Read.member(object, "asOf", Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa),
			dollars: Read.member(
				object,
				"dollars",
				SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
			),
			year: Read.member(
				object,
				"year",
				Read.allOf(Read.integer, [Read.maximum(2147483647), Read.minimum(-2147483648)])
			)
		}),
		false
	)
)

export type SharedBxpdeb7rqernteaxtmwn4qhimhxxqfvbw4ad27hovqsojtmqajna = Read.TypeOf<
	typeof SharedBxpdeb7rqernteaxtmwn4qhimhxxqfvbw4ad27hovqsojtmqajna
>

export const SharedBxpdeb7rqernteaxtmwn4qhimhxxqfvbw4ad27hovqsojtmqajna = Read.array(
	Read.object(
		(object) => ({
			edition: Read.member(
				object,
				"edition",
				Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
			),
			slippageCeiling: Read.member(
				object,
				"slippageCeiling",
				SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
			)
		}),
		false
	)
)

export type SharedBzoml6fisxrpjlii6ixurz3r5py2cgztaqsmsz4zdxvcekkrsvjq = Read.TypeOf<
	typeof SharedBzoml6fisxrpjlii6ixurz3r5py2cgztaqsmsz4zdxvcekkrsvjq
>

export const SharedBzoml6fisxrpjlii6ixurz3r5py2cgztaqsmsz4zdxvcekkrsvjq = Read.object(
	(object) => ({
		cik: Read.optionalMember(
			object,
			"cik",
			SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
		),
		concepts: Read.optionalMember(
			object,
			"concepts",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		sentence: Read.optionalMember(
			object,
			"sentence",
			SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
		)
	}),
	false
)

export type SharedD2fveznstw2ynri2tr7ojhncaxjsdaqy3c4fc5kwennkpstcaaqq = Read.TypeOf<
	typeof SharedD2fveznstw2ynri2tr7ojhncaxjsdaqy3c4fc5kwennkpstcaaqq
>

export const SharedD2fveznstw2ynri2tr7ojhncaxjsdaqy3c4fc5kwennkpstcaaqq = Read.object(
	(object) => ({
		_tag: Read.member(object, "_tag", Read.literal("transport")),
		message: Read.member(object, "message", Read.string),
		retry: Read.member(object, "retry", Read.literal("safe"))
	}),
	false
)

export type SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq = Read.TypeOf<
	typeof SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
>

export const SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq = Read.string

export type SharedD3swpguzw4fs57t5h5622m6whwtziblsww4icwzdmena3cbh3kwq = Read.TypeOf<
	typeof SharedD3swpguzw4fs57t5h5622m6whwtziblsww4icwzdmena3cbh3kwq
>

export const SharedD3swpguzw4fs57t5h5622m6whwtziblsww4icwzdmena3cbh3kwq = Read.object(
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
							"loginConnectionLimit",
							"tooManyConnections",
							"providerUnavailable",
							"layerReleased",
							"verifierUnavailable",
							"sessionLost",
							"slotInvalidated",
							"leaderFailed"
						])
					)
				}),
				false
			)
		),
		retry: Read.member(object, "retry", Read.literal("safe"))
	}),
	false
)

export type SharedDxcux5bmlz5au7lruu5ki4yeuablavig5q4bqyvlkrowdy5cdzcq = Read.TypeOf<
	typeof SharedDxcux5bmlz5au7lruu5ki4yeuablavig5q4bqyvlkrowdy5cdzcq
>

export const SharedDxcux5bmlz5au7lruu5ki4yeuablavig5q4bqyvlkrowdy5cdzcq = Read.object(
	(object) => ({
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		maxMembershipChangesPerWeek: Read.optionalMember(
			object,
			"maxMembershipChangesPerWeek",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		maxSaleShare: Read.optionalMember(
			object,
			"maxSaleShare",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		maxSoldShare: Read.optionalMember(
			object,
			"maxSoldShare",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		maxSpread: Read.optionalMember(
			object,
			"maxSpread",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		quoteFreshnessSeconds: Read.optionalMember(
			object,
			"quoteFreshnessSeconds",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		)
	}),
	false
)

export type SharedE2cuntds4jfuy77l4mmtehwqfy5jlqltohdf5bcugmspxzzs6xua = Read.TypeOf<
	typeof SharedE2cuntds4jfuy77l4mmtehwqfy5jlqltohdf5bcugmspxzzs6xua
>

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
						name: Read.member(object, "name", Read.string)
					}),
					false
				),
				Read.object(
					(object) => ({
						field: Read.member(object, "field", Read.string),
						kind: Read.member(object, "kind", Read.literal("field")),
						name: Read.member(object, "name", Read.string)
					}),
					false
				)
			])
		),
		retry: Read.member(object, "retry", Read.literal("never"))
	}),
	false
)

export type SharedGpq4ycxrqpsqjass4rpqrfvsk7xzl44fpd6ziciz4swet5rhgapq = Read.TypeOf<
	typeof SharedGpq4ycxrqpsqjass4rpqrfvsk7xzl44fpd6ziciz4swet5rhgapq
>

export const SharedGpq4ycxrqpsqjass4rpqrfvsk7xzl44fpd6ziciz4swet5rhgapq = Read.object(
	(object) => ({
		asOf: Read.optionalMember(
			object,
			"asOf",
			Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
		),
		dollars: Read.optionalMember(
			object,
			"dollars",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		),
		year: Read.optionalMember(
			object,
			"year",
			Read.allOf(Read.integer, [Read.maximum(2147483647), Read.minimum(-2147483648)])
		)
	}),
	false
)

export type SharedH7dprjiss5peqfbhrlcuf4qycmnjjetikhjxki3viz3opwia7nma = Read.TypeOf<
	typeof SharedH7dprjiss5peqfbhrlcuf4qycmnjjetikhjxki3viz3opwia7nma
>

export const SharedH7dprjiss5peqfbhrlcuf4qycmnjjetikhjxki3viz3opwia7nma = Read.object(
	(object) => ({
		asOf: Read.optionalMember(
			object,
			"asOf",
			Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
		),
		dollars: Read.optionalMember(
			object,
			"dollars",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		)
	}),
	false
)

export type SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa = Read.TypeOf<
	typeof SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
>

export const SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa = Read.string

export type SharedHsu62pzf53bmizrtbyk5lqcpqubusq4j34kbetzvujk3gz7ycfma = Read.TypeOf<
	typeof SharedHsu62pzf53bmizrtbyk5lqcpqubusq4j34kbetzvujk3gz7ycfma
>

export const SharedHsu62pzf53bmizrtbyk5lqcpqubusq4j34kbetzvujk3gz7ycfma = Read.object(
	(object) => ({
		facts: Read.member(
			object,
			"facts",
			Read.object(() => ({}), false)
		),
		params: Read.member(
			object,
			"params",
			Read.object(() => ({}), false)
		)
	}),
	false
)

export type SharedIbp6giw4m7pxhkklp274xrd7uwtdgvuknjt36ocuz55gaoul7boq = Read.TypeOf<
	typeof SharedIbp6giw4m7pxhkklp274xrd7uwtdgvuknjt36ocuz55gaoul7boq
>

export const SharedIbp6giw4m7pxhkklp274xrd7uwtdgvuknjt36ocuz55gaoul7boq = Read.array(
	Read.object(
		(object) => ({
			asOf: Read.member(object, "asOf", Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa),
			dollars: Read.member(
				object,
				"dollars",
				SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
			)
		}),
		false
	)
)

export type SharedIfdnjnxteoiv6bv62j4n7zlh4ceu7hnt7xpuuyzjbigk4qnzocoa = Read.TypeOf<
	typeof SharedIfdnjnxteoiv6bv62j4n7zlh4ceu7hnt7xpuuyzjbigk4qnzocoa
>

export const SharedIfdnjnxteoiv6bv62j4n7zlh4ceu7hnt7xpuuyzjbigk4qnzocoa = Read.array(
	Read.object(
		(object) => ({
			asOf: Read.member(object, "asOf", Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa),
			character: Read.member(object, "character", Read.enumeration(["short", "long"])),
			dollars: Read.member(
				object,
				"dollars",
				SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
			),
			year: Read.member(
				object,
				"year",
				Read.allOf(Read.integer, [Read.maximum(2147483647), Read.minimum(-2147483648)])
			)
		}),
		false
	)
)

export type SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma = Read.TypeOf<
	typeof SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma
>

export const SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma = Read.string

export type SharedK5cclqidvn4bno7k3jtfkqnfkis6l5zsba2xamf6mjyy5q7ndm7q = Read.TypeOf<
	typeof SharedK5cclqidvn4bno7k3jtfkqnfkis6l5zsba2xamf6mjyy5q7ndm7q
>

export const SharedK5cclqidvn4bno7k3jtfkqnfkis6l5zsba2xamf6mjyy5q7ndm7q = Read.object(
	(object) => ({
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		from: Read.optionalMember(
			object,
			"from",
			Shared7i6an4msxyst4kh6l4ma4mwiyq4dzfvkevcfqla4nz43zczo44yq
		),
		recipients: Read.optionalMember(
			object,
			"recipients",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		)
	}),
	false
)

export type SharedKaxmaxuc23dfcjghuqsnu4crybcbw764sefxmjdv3mqweeoxitrq = Read.TypeOf<
	typeof SharedKaxmaxuc23dfcjghuqsnu4crybcbw764sefxmjdv3mqweeoxitrq
>

export const SharedKaxmaxuc23dfcjghuqsnu4crybcbw764sefxmjdv3mqweeoxitrq = Read.object(
	(object) => ({
		cik: Read.optionalMember(
			object,
			"cik",
			SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
		),
		dollars: Read.optionalMember(
			object,
			"dollars",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		),
		ipo: Read.optionalMember(
			object,
			"ipo",
			Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
		),
		made: Read.optionalMember(
			object,
			"made",
			Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
		),
		ticker: Read.optionalMember(
			object,
			"ticker",
			SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
		)
	}),
	false
)

export type SharedKytbvonrgqssn57soiqxcage4kb2o4kdgdolfbe7bwdvxrnstkvq = Read.TypeOf<
	typeof SharedKytbvonrgqssn57soiqxcage4kb2o4kdgdolfbe7bwdvxrnstkvq
>

export const SharedKytbvonrgqssn57soiqxcage4kb2o4kdgdolfbe7bwdvxrnstkvq = Read.object(
	(object) => ({
		cik: Read.optionalMember(
			object,
			"cik",
			SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
		),
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		ticker: Read.optionalMember(
			object,
			"ticker",
			SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
		)
	}),
	false
)

export type SharedLovvihp6avc2oxehrcxkhoz6kcujp55dy4bwh7o5giqssnf5o7gq = Read.TypeOf<
	typeof SharedLovvihp6avc2oxehrcxkhoz6kcujp55dy4bwh7o5giqssnf5o7gq
>

export const SharedLovvihp6avc2oxehrcxkhoz6kcujp55dy4bwh7o5giqssnf5o7gq = Read.object(
	(object) => ({
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		from: Read.optionalMember(
			object,
			"from",
			Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
		),
		made: Read.optionalMember(
			object,
			"made",
			Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
		),
		note: Read.optionalMember(
			object,
			"note",
			SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
		)
	}),
	false
)

export type SharedMidtv2f7mdpfdnnew4ljkgguedsf5vkqpx2oculkvkpj57rowv5a = Read.TypeOf<
	typeof SharedMidtv2f7mdpfdnnew4ljkgguedsf5vkqpx2oculkvkpj57rowv5a
>

export const SharedMidtv2f7mdpfdnnew4ljkgguedsf5vkqpx2oculkvkpj57rowv5a = Read.object(
	(object) => ({
		basisValue: Read.optionalMember(
			object,
			"basisValue",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		carryDiscount: Read.optionalMember(
			object,
			"carryDiscount",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		cliffFrom: Read.optionalMember(
			object,
			"cliffFrom",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		covarianceWindow: Read.optionalMember(
			object,
			"covarianceWindow",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		gainFlow: Read.optionalMember(
			object,
			"gainFlow",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		gamma: Read.optionalMember(
			object,
			"gamma",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		),
		kappa: Read.optionalMember(
			object,
			"kappa",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		)
	}),
	false
)

export type SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa = Read.TypeOf<
	typeof SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa
>

export const SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa = Read.string

export type SharedMkyto47bl7gwekrhwevi6636gkbtgqo55jzkfndetx5dynsnl3qa = Read.TypeOf<
	typeof SharedMkyto47bl7gwekrhwevi6636gkbtgqo55jzkfndetx5dynsnl3qa
>

export const SharedMkyto47bl7gwekrhwevi6636gkbtgqo55jzkfndetx5dynsnl3qa = Read.object(
	(object) => ({
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		ordinaryPerReceipt: Read.optionalMember(
			object,
			"ordinaryPerReceipt",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		),
		reason: Read.optionalMember(
			object,
			"reason",
			SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
		),
		ticker: Read.optionalMember(
			object,
			"ticker",
			SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
		)
	}),
	false
)

export type SharedNobbqbx4akjnrmgfrgshari6kt6otj7ki26h3l52vruat6i5vuhq = Read.TypeOf<
	typeof SharedNobbqbx4akjnrmgfrgshari6kt6otj7ki26h3l52vruat6i5vuhq
>

export const SharedNobbqbx4akjnrmgfrgshari6kt6otj7ki26h3l52vruat6i5vuhq = Read.object(
	(object) => ({
		_tag: Read.member(object, "_tag", Read.literal("unchanged")),
		reads: Read.member(
			object,
			"reads",
			Read.object(() => ({}), false)
		)
	}),
	false
)

export type SharedNvhfceecsnygawyf3d7mgtzgfjxglqnwhvrwwnrar54itktotr4a = Read.TypeOf<
	typeof SharedNvhfceecsnygawyf3d7mgtzgfjxglqnwhvrwwnrar54itktotr4a
>

export const SharedNvhfceecsnygawyf3d7mgtzgfjxglqnwhvrwwnrar54itktotr4a = Read.object(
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
							Read.enumeration(["wireAbsent", "bodyUnreadable", "bodyNoJson"])
						)
					}),
					false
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
								"vectorNorm"
							])
						)
					}),
					false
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
								"nullValue"
							])
						),
						place: Read.member(
							object,
							"place",
							Read.oneOf([
								Read.object(
									(object) => ({
										_tag: Read.member(object, "_tag", Read.literal("Slot")),
										name: Read.member(object, "name", Read.string)
									}),
									false
								),
								Read.object(
									(object) => ({ _tag: Read.member(object, "_tag", Read.literal("Fact")) }),
									false
								),
								Read.object(
									(object) => ({
										_tag: Read.member(object, "_tag", Read.literal("Field")),
										field: Read.member(object, "field", Read.string),
										relation: Read.member(object, "relation", Read.string)
									}),
									false
								)
							])
						)
					}),
					false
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
											Read.allOf(Read.integer, [Read.minimum(0)])
										),
										kind: Read.member(object, "kind", Read.literal("message")),
										limit: Read.member(
											object,
											"limit",
											Read.allOf(Read.integer, [Read.minimum(0)])
										),
										statement: Read.member(
											object,
											"statement",
											Read.allOf(Read.integer, [Read.minimum(0)])
										)
									}),
									false
								),
								Read.object(
									(object) => ({
										column: Read.member(object, "column", Read.string),
										input: Read.member(object, "input", Read.string),
										kind: Read.member(object, "kind", Read.literal("literal")),
										limit: Read.member(object, "limit", Read.allOf(Read.integer, [Read.minimum(0)]))
									}),
									false
								),
								Read.object(
									(object) => ({
										column: Read.member(object, "column", Read.string),
										count: Read.member(
											object,
											"count",
											Read.allOf(Read.integer, [Read.minimum(0)])
										),
										input: Read.member(object, "input", Read.string),
										kind: Read.member(object, "kind", Read.literal("elements")),
										limit: Read.member(object, "limit", Read.allOf(Read.integer, [Read.minimum(0)]))
									}),
									false
								),
								Read.object(
									(object) => ({
										bytes: Read.member(
											object,
											"bytes",
											Read.allOf(Read.integer, [Read.minimum(0)])
										),
										column: Read.member(object, "column", Read.string),
										input: Read.member(object, "input", Read.string),
										kind: Read.member(object, "kind", Read.literal("memory")),
										limit: Read.member(object, "limit", Read.allOf(Read.integer, [Read.minimum(0)]))
									}),
									false
								),
								Read.object(
									(object) => ({
										count: Read.member(
											object,
											"count",
											Read.allOf(Read.integer, [Read.minimum(0)])
										),
										kind: Read.member(object, "kind", Read.literal("facts")),
										limit: Read.member(object, "limit", Read.allOf(Read.integer, [Read.minimum(0)]))
									}),
									false
								),
								Read.object(
									(object) => ({
										bytes: Read.member(
											object,
											"bytes",
											Read.allOf(Read.integer, [Read.minimum(0)])
										),
										kind: Read.member(object, "kind", Read.literal("flight")),
										limit: Read.member(object, "limit", Read.allOf(Read.integer, [Read.minimum(0)]))
									}),
									false
								),
								Read.object(
									(object) => ({
										bytes: Read.member(
											object,
											"bytes",
											Read.allOf(Read.integer, [Read.minimum(0)])
										),
										input: Read.member(object, "input", Read.string),
										kind: Read.member(object, "kind", Read.literal("input")),
										limit: Read.member(object, "limit", Read.allOf(Read.integer, [Read.minimum(0)]))
									}),
									false
								)
							])
						)
					}),
					false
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
											Read.enumeration(["envelope", "params", "facts", "window", "size", "anchor"])
										)
									}),
									false
								),
								Read.object(
									(object) => ({
										kind: Read.member(object, "kind", Read.literal("undeclared")),
										parameter: Read.member(object, "parameter", Read.string),
										program: Read.member(object, "program", Read.string)
									}),
									false
								)
							])
						)
					}),
					false
				)
			])
		),
		retry: Read.member(object, "retry", Read.literal("never"))
	}),
	false
)

export type SharedOz4ltz6k5z5lvpu7rl4cz27r4b4ddzphqxwg4fi6spkr4urgropa = Read.TypeOf<
	typeof SharedOz4ltz6k5z5lvpu7rl4cz27r4b4ddzphqxwg4fi6spkr4urgropa
>

export const SharedOz4ltz6k5z5lvpu7rl4cz27r4b4ddzphqxwg4fi6spkr4urgropa = Read.object(
	(object) => ({
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		slippageCeiling: Read.optionalMember(
			object,
			"slippageCeiling",
			SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
		)
	}),
	false
)

export type SharedPwg5hrjtrrrbm4uvumlrz4uit3x5sqsthdyiabgy3j2nl52rie2a = Read.TypeOf<
	typeof SharedPwg5hrjtrrrbm4uvumlrz4uit3x5sqsthdyiabgy3j2nl52rie2a
>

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
							"driverRefused"
						])
					)
				}),
				false
			)
		),
		retry: Read.member(object, "retry", Read.literal("never"))
	}),
	false
)

export type SharedQbnov3mjni7sr32w73r4q7ponozzm5zq5rpftkbzo5iqpcc2qqka = Read.TypeOf<
	typeof SharedQbnov3mjni7sr32w73r4q7ponozzm5zq5rpftkbzo5iqpcc2qqka
>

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
						Read.enumeration(["migrating", "migrated", "wireOther"])
					)
				}),
				false
			)
		),
		retry: Read.member(object, "retry", Read.literal("never"))
	}),
	false
)

export type SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq = Read.TypeOf<
	typeof SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
>

export const SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq = Read.allOf(Read.string, [
	Read.maxLength(4000)
])

export type SharedRe56zzcno5xvhi4vf4mzfdzfs5d25waksygnsqlbu6drrmpgvtwq = Read.TypeOf<
	typeof SharedRe56zzcno5xvhi4vf4mzfdzfs5d25waksygnsqlbu6drrmpgvtwq
>

export const SharedRe56zzcno5xvhi4vf4mzfdzfs5d25waksygnsqlbu6drrmpgvtwq = Read.object(
	(object) => ({
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		live: Read.optionalMember(object, "live", Read.boolean)
	}),
	false
)

export type SharedSrln373drsa7bvaupfqb4vcalwexearvn375lzpjjhdu54ajxpmq = Read.TypeOf<
	typeof SharedSrln373drsa7bvaupfqb4vcalwexearvn375lzpjjhdu54ajxpmq
>

export const SharedSrln373drsa7bvaupfqb4vcalwexearvn375lzpjjhdu54ajxpmq = Read.array(
	Read.object(
		(object) => ({
			asOf: Read.member(object, "asOf", Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa),
			character: Read.member(object, "character", Read.enumeration(["short", "long"])),
			dollars: Read.member(
				object,
				"dollars",
				SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
			),
			year: Read.member(
				object,
				"year",
				Read.allOf(Read.integer, [Read.maximum(2147483647), Read.minimum(-2147483648)])
			)
		}),
		false
	)
)

export type SharedT2zoxhxz2dwzugcs2didwgfawppcvw7g44o33gqvm6tpzcxk6viq = Read.TypeOf<
	typeof SharedT2zoxhxz2dwzugcs2didwgfawppcvw7g44o33gqvm6tpzcxk6viq
>

export const SharedT2zoxhxz2dwzugcs2didwgfawppcvw7g44o33gqvm6tpzcxk6viq = Read.array(
	Read.object(
		(object) => ({
			edition: Read.member(
				object,
				"edition",
				Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
			),
			live: Read.member(object, "live", Read.boolean)
		}),
		false
	)
)

export type SharedU4jaxq7bz4b22ex7a5ijfnh7yw5zad5ldbf7o7fnodwi5b7rzhqa = Read.TypeOf<
	typeof SharedU4jaxq7bz4b22ex7a5ijfnh7yw5zad5ldbf7o7fnodwi5b7rzhqa
>

export const SharedU4jaxq7bz4b22ex7a5ijfnh7yw5zad5ldbf7o7fnodwi5b7rzhqa = Read.object(
	(object) => ({
		buffer: Read.optionalMember(
			object,
			"buffer",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		enter: Read.optionalMember(
			object,
			"enter",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		persist: Read.optionalMember(
			object,
			"persist",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		rankWindow: Read.optionalMember(
			object,
			"rankWindow",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		size: Read.optionalMember(
			object,
			"size",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		stay: Read.optionalMember(
			object,
			"stay",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		)
	}),
	false
)

export type SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q = Read.TypeOf<
	typeof SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q
>

export const SharedUqfpj3vj36eahsuezy53pgnluepzpxtmk7gzjmgggbwbhtz32q7q = Read.object(
	(object) => ({
		added: Read.member(object, "added", SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa),
		deleted: Read.member(
			object,
			"deleted",
			SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa
		),
		put: Read.member(object, "put", SharedMkct36aq7i5mycbkniu5wknlpwmrtkooqgsdbpaik2xwlvmrpqaa)
	}),
	false
)

export type SharedW246z7yirkygo42rvejiwqkykrdnpiknupqqkuvo6qzjfzguuvza = Read.TypeOf<
	typeof SharedW246z7yirkygo42rvejiwqkykrdnpiknupqqkuvo6qzjfzguuvza
>

export const SharedW246z7yirkygo42rvejiwqkykrdnpiknupqqkuvo6qzjfzguuvza = Read.array(
	Read.object(
		(object) => ({
			asOf: Read.member(object, "asOf", Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa),
			dollars: Read.member(
				object,
				"dollars",
				SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
			),
			year: Read.member(
				object,
				"year",
				Read.allOf(Read.integer, [Read.maximum(2147483647), Read.minimum(-2147483648)])
			)
		}),
		false
	)
)

export type SharedWycryyddna4jnnk4yxvszpbksrtngz6a63qtbgegzmp5nxlr4xwq = Read.TypeOf<
	typeof SharedWycryyddna4jnnk4yxvszpbksrtngz6a63qtbgegzmp5nxlr4xwq
>

export const SharedWycryyddna4jnnk4yxvszpbksrtngz6a63qtbgegzmp5nxlr4xwq = Read.object(
	(object) => ({
		_tag: Read.member(object, "_tag", Read.literal("route")),
		message: Read.member(object, "message", Read.string),
		retry: Read.member(object, "retry", Read.literal("never"))
	}),
	false
)

export type SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq = Read.TypeOf<
	typeof SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
>

export const SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq = Read.string

export type SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq = Read.TypeOf<
	typeof SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq
>

export const SharedZ67ozf62d7rutnlbzija5xdh3p5rbc7why6s5nfqweiomigjtekq = Read.object(
	(object) => ({
		asOf: Read.optionalMember(object, "asOf", Read.enumeration(["clock", "place", "call"])),
		dollars: Read.optionalMember(object, "dollars", Read.enumeration(["clock", "place", "call"])),
		year: Read.optionalMember(object, "year", Read.enumeration(["clock", "place", "call"]))
	}),
	false
)

export type SharedZbqzgmwgcq2g2nocu6pw63qph4ch6lslkfrsodwv2xpf2nsa3maq = Read.TypeOf<
	typeof SharedZbqzgmwgcq2g2nocu6pw63qph4ch6lslkfrsodwv2xpf2nsa3maq
>

export const SharedZbqzgmwgcq2g2nocu6pw63qph4ch6lslkfrsodwv2xpf2nsa3maq = Read.object(
	(object) => ({
		asOf: Read.optionalMember(
			object,
			"asOf",
			Shared5x6li7xvgablch3hsw5u5nvt2to3pszrnc3u2xeged2lky4ri2fa
		),
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		reason: Read.optionalMember(
			object,
			"reason",
			SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
		),
		shares: Read.optionalMember(
			object,
			"shares",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		ticker: Read.optionalMember(
			object,
			"ticker",
			SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
		)
	}),
	false
)

export type SharedZfara5x4hsykrkqilp4ifyfny4uq727v2hge4ofeqd2fd5u4crtq = Read.TypeOf<
	typeof SharedZfara5x4hsykrkqilp4ifyfny4uq727v2hge4ofeqd2fd5u4crtq
>

export const SharedZfara5x4hsykrkqilp4ifyfny4uq727v2hge4ofeqd2fd5u4crtq = Read.object(
	(object) => ({
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		),
		intensity: Read.optionalMember(
			object,
			"intensity",
			SharedD3ogj7ts2qkulux5ib6zgqkruhnqulytol4ibbgybq5yk4ta4ysq
		),
		reason: Read.optionalMember(
			object,
			"reason",
			SharedQdamuste7ijh3iicgizdnr4qrne52hjfur635iz6fp5mcqnzymcq
		),
		ticker: Read.optionalMember(
			object,
			"ticker",
			SharedXvtwlukdsgrwpojmzzbycwgne7gdkqkwdybaewot5pwgrx6soonq
		)
	}),
	false
)

export type SharedZigjtkuhqim5ty6nc6c2tmr2autojqenphfwrlao54z4xl6hw2oa = Read.TypeOf<
	typeof SharedZigjtkuhqim5ty6nc6c2tmr2autojqenphfwrlao54z4xl6hw2oa
>

export const SharedZigjtkuhqim5ty6nc6c2tmr2autojqenphfwrlao54z4xl6hw2oa = Read.object(
	(object) => ({
		cik: Read.optionalMember(
			object,
			"cik",
			SharedHqzpwzz45zialr3vlnjz7ej7kzii7cldpiyq3gh6jdqg6zufxfaa
		),
		concept: Read.optionalMember(
			object,
			"concept",
			SharedIlvcaecilt7wnu22k2gbph63lvgk2uev5yxburqiec2iagfty5ma
		),
		edition: Read.optionalMember(
			object,
			"edition",
			Shared6ar7yxolnxn7agpliwe62odjwpdxhawz5a66diumg5gpltic4bda
		)
	}),
	false
)

export type SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq = Read.TypeOf<
	typeof SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq
>

export const SharedZqmpzqxl5l24d3nbeo5ypsodxrfttvrvji6qaroqutmh2zowbhdq = Read.string
