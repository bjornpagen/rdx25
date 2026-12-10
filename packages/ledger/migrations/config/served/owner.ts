/**
 * The served workload of login owner, its served file owner.json, typed as the configuration's login of its
 * name: an application imports it whole. It imports the file through its loader, which TypeScript reads as its
 * declaration owner.json.d.mts, so no TypeScript program parses its JSON. Written by grizzle generate;
 * grizzle check holds it to the compile.
 */
import * as gRuntime from "@bjornpagen/grizzle/runtime"
import { Result } from "effect"
import type config from "../../../grizzle.config.ts"
import file from "./owner.json.mjs"

const login = "owner"

export default Result.getOrThrow(gRuntime.servedLogin<typeof config, typeof login>(file, login))
