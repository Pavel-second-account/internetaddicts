// Яндекс Метрика, «Просмотры URL», 28.06–27.12.2026.
// Статьи с 15 и более просмотрами по убыванию, с учётом вариантов URL.
const rankedSlugs = [
	"test-na-internet-zavisimost",
	"300_idei_chem_zanyatsya_bez_ispolzovaniya_interneta",
	"chto-takoe-internet-zavisimost",
	"preambula-internet-zavisimyh",
	"kto-takoj-sponsor-nastavnik-v-anonimnyh-internet-zavisimyh",
	"12-shagov-chast-zhizni",
	"chto-probovali-do-12-shagov",
	"biblioteka-addiktosofa",
	"chto-delat-esli-vash-drug-ili-chlen-semi-internet-zavisimyj",
	"kto-takie-aiz",
	"addict-symptoms",
	"chto_delat_esli_silnaya_tyaga",
	"odin-iz-metodov-prohozhdeniya-shagov-aiz",
	"kontent_rekomendovannyy_k_polnomu_isklyucheniyu",
	"sostavlenie_krugov",
	"format_dvustoronney_molitvy",
	"priznaki-zavisimosti-ot-iskusstvennogo-intellekta-ii",
	"rekomendatsii-vedushchemu-na-sobranii",
	"profilaktika-sryvov-pri-media-zavisimosti",
]

const ranks = new Map(rankedSlugs.map((slug, index) => [slug, index]))

// Прежний порядок статей с совпадающими датами публикации на /posts.
const sameDayOrder = [
	"princzipy-12-shagov-v-nashih-delah",
	"sluzhenie-eto-vyrazhenie-nashej-blagodarnosti-sodruzhestvu",
	"kak-sozdat-gruppu-aiz",
	"kak-perestat-zalipat-v-internete",
	"ponyatie-trezvosti-ili-chistoty-v-aiz-est-li-eti-ponyatiya-zdes",
]

type Post = { slug: string; data: { pubDate: Date | string } }

export function sortPostsForLiterature(posts: Post[], now = new Date()) {
	// Даты публикации указаны без времени. Граница включительна по московскому календарю.
	const today = new Date(now.toLocaleDateString("sv-SE", { timeZone: "Europe/Moscow" }))
	const year = today.getUTCFullYear()
	const month = today.getUTCMonth() - 6
	const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
	const cutoff = Date.UTC(year, month, Math.min(today.getUTCDate(), lastDay))

	function rank(slug: string, date: number) {
		if (date >= cutoff && date <= +today) return -1
		return ranks.get(slug) ?? rankedSlugs.length
	}

	posts.sort((a, b) => {
		const dateA = +new Date(a.data.pubDate)
		const dateB = +new Date(b.data.pubDate)
		return rank(a.slug, dateA) - rank(b.slug, dateB)
			|| dateB - dateA
			|| sameDayOrder.indexOf(a.slug) - sameDayOrder.indexOf(b.slug)
	})
}
