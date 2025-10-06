import { httpError } from "$lib/server/httpError.js"

export function getTraktAccessToken(cookies) {
	const token = cookies.get("trakt_token")
	if (!token) throw httpError("Not authenticated", 401)

	let access_token
	try {
		access_token = JSON.parse(token)?.access_token
	} catch {
		throw httpError("Invalid token", 400)
	}

	if (!access_token) throw httpError("Invalid token", 400)

	return access_token
}
