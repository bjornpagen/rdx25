import type * as gConfig from "@bjornpagen/grizzle"
export default {
	modules: [
		"src/constants.schema.ts",
		"src/domains.schema.ts",
		"src/config.schema.ts",
		"src/sec.schema.ts",
		"src/account.schema.ts",
		"src/desk.schema.ts",
		"src/scales.schema.ts",
		"src/logins.schema.ts"
	],
	installer: "managedAdministrator",
	planAdvice: "on",
	retirements: []
} satisfies gConfig.Config
