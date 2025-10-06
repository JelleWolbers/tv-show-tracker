import { json } from "@sveltejs/kit"
import { getTraktAccessToken } from "$lib/server/traktAuth.js"
import { traktFetch } from "$lib/server/traktFetch.js"

export async function GET({ cookies }) {
	try {
		const accessToken = getTraktAccessToken(cookies)
		const data = await traktFetch("/users/me/lists/tracklist/items/shows/rank/asc?extended=images", accessToken)
		return json(data)
	} catch (error) {
		return json({ error: error.message }, { status: error.status || 500 })
	}
}
