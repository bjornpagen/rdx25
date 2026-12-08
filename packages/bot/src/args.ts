import { Array as Arr } from "effect"

/** The command line's own arguments, after node and the script: what an entry point decodes through its Schema. */
export const commandArguments = (): ReadonlyArray<string> => Arr.drop(process.argv, 2)
