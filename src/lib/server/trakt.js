import { TRAKT_CLIENT_ID } from "$env/static/private"

export async function fetchFromTrakt(endpoint, accessToken) {
	const url = `https://api.trakt.tv${endpoint}`
	try {
		const res = await fetch(url, {
			headers: {
				Authorization: `Bearer ${accessToken}`,
				"trakt-api-version": "2",
				"trakt-api-key": TRAKT_CLIENT_ID,
			},
		})
		if (!res.ok) throw new Error(`Trakt API Error (status ${res.status})`)
		return await res.json()
	} catch (error) {
		console.error(`Fetch from Trakt error: `, error, ` (endpoint ${endpoint})`)
		throw error
	}
}
