import { json } from "@sveltejs/kit"
import { getTraktAccessToken } from "$lib/server/traktAuth.js"
import { traktFetch } from "$lib/server/traktFetch.js"

export async function GET({ cookies }) {
	try {
		const accessToken = getTraktAccessToken(cookies)
		const data = await traktFetch("/users/me/watchlist/all/rank/asc?extended=images", accessToken)
		return json(data)
	} catch (error) {
		return json({ error: error.message }, { status: error.status || 500 })
	}
}

export async function POST({ cookies, request }) {
	try {
		const accessToken = getTraktAccessToken(cookies)
		const body = await request.json()
		const data = await traktFetch("/sync/watchlist", accessToken, {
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
		const data = await traktFetch("/sync/watchlist/remove", accessToken, {
			method: "POST",
			body,
		})
		return json(data)
	} catch (error) {
		return json({ error: error.message }, { status: error.status || 500 })
	}
}
