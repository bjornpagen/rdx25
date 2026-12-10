/**
 * The loader of login bot's served file bot.json, the one module that imports its JSON, which TypeScript
 * reads as its declaration bot.json.d.mts, so no TypeScript program parses it. Written by grizzle generate;
 * grizzle check holds it to the compile.
 */
import file from "./bot.json" with { type: "json" }

export default file
