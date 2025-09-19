export async function load({ fetch, cookies }) {
	const token = cookies.get("trakt_token")
	if (!token) return { loggedIn: false, user: null }

	const res = await fetch("/api/trakt/profile")
	if (!res.ok) return { loggedIn: false, user: null }

	const user = await res.json()
	return { loggedIn: true, user }
}
