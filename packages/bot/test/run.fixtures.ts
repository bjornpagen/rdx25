import { boolean, type Gen, int } from "@bjornpagen/testing/gen"
import { Schema } from "effect"

/** The failure a drawn job ends in, named by its number. */
export class JobFailed extends Schema.TaggedError<JobFailed, { readonly brand: unique symbol }>()(
	"JobFailed",
	{
		number: Schema.Finite
	}
) {}

/** A job that ends, or fails with a drawn failure. */
export const jobGen: Gen<Readonly<{ fails: boolean; number: number }>> = (source) => ({
	fails: source.draw(boolean),
	number: source.draw(int(0, 1_000_000))
})
