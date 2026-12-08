import { Desk } from "#desk.ts"
import { Bot, Owner, Refreshing } from "#logins.ts"

/** The ledger's one installation, which grizzle generate and check compile: the desk, over the account, SEC's facts and the configuration. */
export const schemas = [Desk] as const

/** The owner's, the refresh's and the bot's logins, through which every role and workload of the ledger is installed. */
export const logins = [Owner, Refreshing, Bot] as const
