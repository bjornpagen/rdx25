/**
 * The loader of login refresh's served file refresh.json, the one module that imports its JSON, which TypeScript
 * reads as its declaration refresh.json.d.mts, so no TypeScript program parses it. Written by grizzle generate;
 * grizzle check holds it to the compile.
 */
import file from "./refresh.json" with { type: "json" }

export default file
