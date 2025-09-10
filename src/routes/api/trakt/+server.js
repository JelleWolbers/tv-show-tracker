import { json } from "@sveltejs/kit"
import { TRAKT_CLIENT_ID, TRAKT_CLIENT_SECRET } from "$env/static/private"

export async function POST({ request }) {
	const { code } = await request.json()
	const clientId = TRAKT_CLIENT_ID
	const clientSecret = TRAKT_CLIENT_SECRET
	const redirectUri = "http://localhost:5173/auth/callback"
	const res = await fetch("https://api.trakt.tv/oauth/token", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			code,
			client_id: clientId,
			client_secret: clientSecret,
			redirect_uri: redirectUri,
			grant_type: "authorization_code",
		}),
	})
	const data = await res.json()
	return json(data)
}
