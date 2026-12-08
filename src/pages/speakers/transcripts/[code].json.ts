import type { APIRoute, GetStaticPaths } from "astro"
import { Marked, type Token } from "marked"
import { SPEAKER_TRANSCRIPTS } from "@/data/speaker-transcripts"
import { SPEAKERS } from "@/data/speakers"

export const getStaticPaths: GetStaticPaths = () =>
	SPEAKERS.filter(({ code }) => SPEAKER_TRANSCRIPTS.has(code)).map(({ code }) => ({
		params: { code },
		props: { text: SPEAKER_TRANSCRIPTS.get(code) },
	}))

const markdown = new Marked()
markdown.use({
	renderer: {
		html({ text }) {
			return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
		},
	},
})

export const GET: APIRoute = ({ props }) => {
	const pages: string[] = []
	let section: Token[] = []
	let hasHeading = false
	for (const token of markdown.lexer(props.text)) {
		if (token.type === "heading" && token.depth === 2) {
			if (hasHeading) {
				pages.push(markdown.parser(section))
				section = []
			}
			hasHeading = true
		}
		section.push(token)
	}
	if (section.some(token => token.type !== "space")) pages.push(markdown.parser(section))

	return new Response(JSON.stringify(pages), {
		headers: { "Content-Type": "application/json; charset=utf-8" },
	})
}
