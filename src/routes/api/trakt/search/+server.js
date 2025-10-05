import { json } from "@sveltejs/kit"
import { TRAKT_CLIENT_ID } from "$env/static/private"

export async function GET({ cookies, url }) {
	const token = cookies.get("trakt_token")
	if (!token) return json({ error: "Not authenticated" }, { status: 401 })

	let access_token
	try {
		access_token = JSON.parse(token)?.access_token
	} catch (error) {
		return json({ error: "Invalid token" }, { status: 400 })
	}
	if (!access_token) return json({ error: "Invalid token" }, { status: 400 })

	const query = url.searchParams.get("query")
	if (!query) return json({ error: "Missing 'query' parameter" }, { status: 400 })

	try {
		const res = await fetch(`https://api.trakt.tv/search/show?query=${encodeURIComponent(query)}&extended=images`, {
			headers: {
				"trakt-api-version": "2",
				"trakt-api-key": TRAKT_CLIENT_ID,
				Authorization: `Bearer ${access_token}`,
			},
		})
		if (!res.ok) {
			console.error(`Trakt API error: ${res.status}`)
			return json({ error: `Trakt API error (${res.status})` }, { status: res.status })
		}
		const data = await res.json()
		return json(data)
	} catch (error) {
		console.error("Failed to fetch from Trakt: ", error)
		return json({ error: "Failed to fetch from Trakt" }, { status: 500 })
	}
}
