import { json } from "@sveltejs/kit"
import { TRAKT_CLIENT_ID } from "$env/static/private"

export async function GET({ cookies }) {
	const token = cookies.get("trakt_token")
	if (!token) return json({ error: "Not authenticated" }, { status: 401 })

	const { access_token } = JSON.parse(token)

	const res = await fetch(`https://api.trakt.tv/users/me/lists/tracking/items/shows/rank/asc`, {
		headers: {
			Authorization: `Bearer ${access_token}`,
			"trakt-api-version": "2",
			"trakt-api-key": TRAKT_CLIENT_ID,
		},
	})

	const data = await res.json()
	return json(data)
}
