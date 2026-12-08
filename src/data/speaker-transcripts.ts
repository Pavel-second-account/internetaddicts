const files = import.meta.glob<string>("../transcripts/*.md", {
	eager: true,
	import: "default",
	query: "?raw",
})

export const SPEAKER_TRANSCRIPTS = new Map(
	Object.entries(files).map(([path, text]) => [
		path.slice(path.lastIndexOf("/") + 1, -3),
		text,
	]),
)
