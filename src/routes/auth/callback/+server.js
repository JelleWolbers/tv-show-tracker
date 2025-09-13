import { redirect } from "@sveltejs/kit"
import { TRAKT_CLIENT_ID, TRAKT_CLIENT_SECRET, TRAKT_REDIRECT_URI } from "$env/static/private"

export async function GET({ url, cookies }) {
	const code = url.searchParams.get("code")
	if (!code) {
		throw redirect(302, "/auth/login")
	}

	const res = await fetch("https://api.trakt.tv/oauth/token", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({
			code,
			client_id: TRAKT_CLIENT_ID,
			client_secret: TRAKT_CLIENT_SECRET,
			redirect_uri: TRAKT_REDIRECT_URI,
			grant_type: "authorization_code",
		}),
	})

	if (!res.ok) {
		console.error("Token exchange failed:", await res.text())
		throw redirect(302, "/")
	}

	const token = await res.json()

	cookies.set("trakt_token", JSON.stringify(token), {
		path: "/",
		httpOnly: true,
		sameSite: "lax",
		secure: process.env.NODE_ENV === "production",
		maxAge: token.expires_in,
	})

	throw redirect(302, "/tracking")
}
