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

// Stable public paths. Adding a transcript to the inline reader alone must not publish a page.
export const SPEAKER_PAGES = [
	{
		code: "interview_1",
		slug: "telefon-igry-i-novosti",
		description: "Интервью о зависимости от телефона, игр и новостей. Первые признаки потери контроля, поиск помощи и первое собрание АИЗ.",
	},
	{
		code: "seminar_boundaries_1",
		slug: "seminar-po-granitsam-1",
		description: "Первая часть семинара о границах в использовании интернета. Зачем нужны три круга и когда пересматривать свои границы.",
	},
	{
		code: "stas_2",
		slug: "istoriya-sozdaniya-aiz",
		description: "Как появилась первая группа Анонимных интернет-зависимых и зачем участникам понадобилось отдельное сообщество.",
	},
	{
		code: "stanislav_2",
		slug: "pervye-shagi-v-aiz",
		description: "Рассказ для новичков о первом шаге, чувстве вины и о том, как отличать работу за компьютером от ухода в интернет.",
	},
	{
		code: "aleksandra_1",
		slug: "do-i-posle-prihoda-v-aiz",
		description: "Личный рассказ об изоляции, знакомстве с программой АИЗ и изменениях в повседневной жизни. Ответы на вопросы участников.",
	},
	{
		code: "demyan_3",
		slug: "zdorovye-granitsy",
		description: "Опыт выстраивания границ в отношениях с интернетом и людьми. Красная, жёлтая и зелёная границы на практике.",
	},
	{
		code: "sergey_4",
		slug: "opyt-vyzdorovleniya",
		description: "Что привело в АИЗ, как менялись ожидания от программы и что дало повторное прохождение шагов.",
	},
	{
		code: "anastasiya_s_3",
		slug: "kargo-kult-v-aiz",
		description: "Разбор ошибок в выздоровлении после изучения первых трёх традиций АИЗ. Единство группы, безопасность и роль спонсора.",
	},
	{
		code: "margarita_1",
		slug: "12-shagov-v-aiz",
		description: "Опыт прохождения программы 12 шагов в АИЗ. Переломный момент, пятый и девятый шаги и ежедневная практика.",
	},
	{
		code: "natalya_1",
		slug: "malaya-gruppa-so-sponsorom",
		description: "Как проходит работа по шагам в малой группе со спонсором. Опыт первого шага, поддержка группы и инструменты трезвости.",
	},
]
