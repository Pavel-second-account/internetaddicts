import { Marked } from "marked"

export const transcriptMarkdown = new Marked()
transcriptMarkdown.use({
	renderer: {
		html({ text }) {
			return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
		},
	},
})
