import { Effect } from "effect"
import { buildSync } from "esbuild"

/**
 * Builds the templates for Node (§7): esbuild compiles `src/templates.tsx` and the templates it imports with the
 * automatic JSX runtime into one ES module, `dist/templates.js`, with `@bjornpagen/email` and the React Email components it
 * composes inside, and leaves to Node only the packages this one declares. Node's type stripping runs no JSX, so the
 * bot imports this build; the typecheck reads the `.tsx` sources. It writes JavaScript alone, never html.
 */
const build = Effect.try({
	try: () =>
		buildSync({
			absWorkingDir: import.meta.dirname,
			entryPoints: ["src/templates.tsx"],
			outfile: "dist/templates.js",
			bundle: true,
			format: "esm",
			platform: "node",
			target: "esnext",
			jsx: "automatic",
			external: ["react", "react/*", "react-dom", "react-dom/*", "effect", "@rdx25/*"],
			logLevel: "warning"
		}),
	catch: (cause) => `esbuild failed: ${String(cause)}`
})

Effect.runSync(build)
