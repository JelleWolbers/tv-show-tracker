import { redirect } from "@sveltejs/kit"
import { TRAKT_CLIENT_ID, TRAKT_REDIRECT_URI } from "$env/static/private"

export async function GET() {
	const url = new URL("https://trakt.tv/oauth/authorize")
	url.searchParams.set("response_type", "code")
	url.searchParams.set("client_id", TRAKT_CLIENT_ID)
	url.searchParams.set("redirect_uri", TRAKT_REDIRECT_URI)

	throw redirect(302, url.toString())
}
