import { json } from "@sveltejs/kit"
import { getTraktAccessToken } from "$lib/server/traktAuth.js"
import { traktFetch } from "$lib/server/traktFetch.js"

export async function GET({ cookies, url }) {
	try {
		const accessToken = getTraktAccessToken(cookies)

		const query = url.searchParams.get("query")
		if (!query) return json({ error: "Missing 'query' parameter" }, { status: 400 })

		const data = await traktFetch(`/search/show?query=${encodeURIComponent(query)}&extended=images`, accessToken)
		return json(data)
	} catch (error) {
		return json({ error: error.message }, { status: error.status || 500 })
	}
}
