import { json } from "@sveltejs/kit"
import { fetchFromTrakt } from "$lib/server/trakt.js"

export async function GET({ cookies, url }) {
	const token = cookies.get("trakt_token")
	if (!token) return json({ error: "Not authenticated" }, { status: 401 })
	const { access_token: accessToken } = JSON.parse(token)

	const show = url.searchParams.get("show")
	if (!show) return json({})

	try {
		const data = await fetchFromTrakt(`/shows/${encodeURIComponent(show)}/progress/watched`, accessToken)
		return json(data)
	} catch (error) {
		console.error("Failed to fetch from Trakt. Error: ", error)
		return json({ error: "Failed to fetch from Trakt" }, { status: 500 })
	}
}
