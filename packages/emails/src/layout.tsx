import {
	DataTable,
	Divider,
	Email,
	Footer,
	Header,
	Paragraph,
	Section
} from "@bjornpagen/email/components"
import { Array as Arr, Option } from "effect"
import type { Section as ViewSection, View } from "#views.ts"

/** One section: its title, its lines, and its table when it has one, set off as an alert when it is one. */
function SectionBlock(props: Readonly<{ section: ViewSection }>) {
	const { section } = props
	return (
		<Section title={section.title} tone={section.tone}>
			{Arr.map(section.lines, (line, at) => (
				<Paragraph key={at}>{line}</Paragraph>
			))}
			{Option.match(section.table, {
				onNone: () => null,
				onSome: (table) => <DataTable head={table.head} rows={table.rows} />
			})}
		</Section>
	)
}

/**
 * The frame every rdx25 email shares, in the owner's one look: its preview line, a header naming rdx25 above the
 * view's heading, its sections, and a footer saying what sent it.
 */
export function Layout(props: Readonly<{ view: View; footer: string }>) {
	const { view } = props
	return (
		<Email preview={view.preview} head={null}>
			<Header eyebrow="rdx25" title={view.heading} />
			{Arr.map(view.sections, (section, at) => (
				<SectionBlock key={at} section={section} />
			))}
			<Divider />
			<Footer>{props.footer}</Footer>
		</Email>
	)
}
