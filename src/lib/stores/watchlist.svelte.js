import { writable } from "svelte/store"

export const watchlist = writable([])
export const watchlistIsLoading = writable(false)
export const watchlistErrorMessage = writable(null)

export async function loadWatchlist() {
	watchlistIsLoading.set(true)
	watchlistErrorMessage.set(null)
	try {
		const res = await fetch("/api/trakt/watchlist")
		if (!res.ok) {
			const errorObjectOrEmptyObject = await res.json().catch(() => ({})) // in case the server does not return JSON at all
			watchlistErrorMessage.set(errorObjectOrEmptyObject.error ?? `Server error (${res.status})`)
			return
		}
		watchlist.set(await res.json())
	} catch (error) {
		watchlistErrorMessage.set(error.message)
	} finally {
		watchlistIsLoading.set(false)
	}
}
