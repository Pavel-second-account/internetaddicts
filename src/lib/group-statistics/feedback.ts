import { randomUUID } from "node:crypto"
import { mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises"
import { homedir } from "node:os"
import { join, resolve } from "node:path"

export const feedbackPath = "/statistics/feedback"
export const feedbackRecordsPath = "/group-statistics/feedback"

export const feedbackSections = [
	{ id: "calls", title: "Фидбэк от звонков" },
	{ id: "internet-addicts", title: "Фидбэк от интернет-зависимых" },
] as const

type FeedbackCategory = (typeof feedbackSections)[number]["id"]

export const maxFeedbackLength = 5000
export const maxFeedbackAuthorLength = 80

export interface FeedbackEntry {
	category: FeedbackCategory
	message: string
	author: string | null
	timestamp: string
}

function dataDirectory(): string {
	const configured = process.env.AIZ_FEEDBACK_DATA_DIR?.trim()
	if (configured) return resolve(configured)
	return process.env.NODE_ENV === "production"
		? "/opt/internetaddicts/shared/feedback"
		: join(homedir(), ".local", "state", "internetaddicts", "feedback")
}

export async function saveFeedback(entry: Omit<FeedbackEntry, "timestamp">): Promise<void> {
	const directory = dataDirectory()
	await mkdir(directory, { recursive: true, mode: 0o700 })
	const file = join(directory, `${randomUUID()}.json`)
	const temporaryFile = `${file}.tmp`
	const record: FeedbackEntry = { ...entry, timestamp: new Date().toISOString() }
	try {
		await writeFile(temporaryFile, `${JSON.stringify(record)}\n`, { flag: "wx", mode: 0o600 })
		await rename(temporaryFile, file)
	} catch (error) {
		await rm(temporaryFile, { force: true }).catch(() => undefined)
		throw error
	}
}

export async function listFeedback(): Promise<FeedbackEntry[]> {
	const directory = dataDirectory()
	const entries = await readdir(directory, { withFileTypes: true }).catch(error => {
		if (error.code === "ENOENT") return []
		throw error
	})
	const records = await Promise.all(
		entries
			.filter(file => file.isFile() && file.name.endsWith(".json"))
			.map(async file => JSON.parse(await readFile(join(directory, file.name), "utf8")) as FeedbackEntry),
	)
	return records.sort((first, second) => second.timestamp.localeCompare(first.timestamp))
}
