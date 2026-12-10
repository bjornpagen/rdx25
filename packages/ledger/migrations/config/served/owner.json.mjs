/**
 * The loader of login owner's served file owner.json, the one module that imports its JSON, which TypeScript
 * reads as its declaration owner.json.d.mts, so no TypeScript program parses it. Written by grizzle generate;
 * grizzle check holds it to the compile.
 */
import file from "./owner.json" with { type: "json" }

export default file
