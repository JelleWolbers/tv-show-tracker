import { json } from "@sveltejs/kit"
import { TRAKT_CLIENT_ID } from "$env/static/private"

export async function GET({ request, url }) {
	const token = url.searchParams.get("token")
	if (!token) return json({ error: "No token" }, { status: 401 })

	const res = await fetch("https://api.trakt.tv/users/me", {
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${token}`,
			"trakt-api-version": "2",
			"trakt-api-key": TRAKT_CLIENT_ID,
		},
	})

	const data = await res.json()
	return json(data)
}
