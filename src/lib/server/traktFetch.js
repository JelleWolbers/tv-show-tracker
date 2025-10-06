import { TRAKT_CLIENT_ID } from "$env/static/private"
import { httpError } from "$lib/server/httpError.js"

export async function traktFetch(path, accessToken, options = {}) {
	try {
		const res = await fetch(`https://api.trakt.tv${path}`, {
			method: options.method || "GET",
			headers: {
				"trakt-api-version": "2",
				"trakt-api-key": TRAKT_CLIENT_ID,
				Authorization: `Bearer ${accessToken}`,
				"Content-Type": "application/json",
				...(options.headers || {}),
			},
			body: options.body ? JSON.stringify(options.body) : undefined,
			signal: options.signal,
		})

		if (!res.ok) {
			const text = await res.text().catch(() => "")
			throw httpError(text ? `Trakt API error (${res.status}): ${text}` : `Trakt API error (${res.status})`, res.status)
		}

		try {
			return await res.json()
		} catch {
			throw httpError("Invalid JSON response from Trakt", 502)
		}
	} catch (error) {
		if (!error.status) throw httpError(error.message, 502)
		throw error
	}
}
