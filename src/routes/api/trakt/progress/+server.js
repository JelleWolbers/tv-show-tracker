import { json } from "@sveltejs/kit"
import { getTraktAccessToken } from "$lib/server/traktAuth.js"
import { traktFetch } from "$lib/server/traktFetch.js"

export async function GET({ cookies, url }) {
	try {
		const accessToken = getTraktAccessToken(cookies)

		const show = url.searchParams.get("show")
		if (!show) return json({ error: "Missing 'show' parameter" }, { status: 400 })

		const data = await traktFetch(`/shows/${encodeURIComponent(show)}/progress/watched`, accessToken)
		return json(data)
	} catch (error) {
		return json({ error: error.message }, { status: error.status || 500 })
	}
}

export async function POST({ cookies, request }) {
	try {
		const accessToken = getTraktAccessToken(cookies)
		const body = await request.json()
		const data = await traktFetch("/sync/history", accessToken, {
			method: "POST",
			body,
		})
		return json(data)
	} catch (error) {
		return json({ error: error.message }, { status: error.status || 500 })
	}
}

export async function DELETE({ cookies, request }) {
	try {
		const accessToken = getTraktAccessToken(cookies)
		const body = await request.json()
		const data = await traktFetch("/sync/history/remove", accessToken, {
			method: "POST",
			body,
		})
		return json(data)
	} catch (error) {
		return json({ error: error.message }, { status: error.status || 500 })
	}
}
