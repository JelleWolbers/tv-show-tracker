import { json } from "@sveltejs/kit"
import { TRAKT_CLIENT_ID } from "$env/static/private"

export async function GET({ cookies, url }) {
	const token = cookies.get("trakt_token")
	if (!token) return json({ error: "Not authenticated" }, { status: 401 })
	const { access_token } = JSON.parse(token)

	const query = url.searchParams.get("query")
	if (!query) return json([])

	try {
		const res = await fetch(`https://api.trakt.tv/search/show?query=${encodeURIComponent(query)}`, {
			headers: {
				Authorization: `Bearer ${access_token}`,
				"trakt-api-version": "2",
				"trakt-api-key": TRAKT_CLIENT_ID,
			},
		})
		if (!res.ok) return json({ error: `Trakt API Error` }, { status: res.status })
		const data = await res.json()
		return json(data)
	} catch (err) {
		return json({ error: "Internal server error" }, { status: 500 })
	}
}
