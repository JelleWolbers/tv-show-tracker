import { writable } from "svelte/store"
import { addShowToTracklist } from "$lib/stores/tracklist.svelte.js"
import { delay } from "$lib/utils/delay"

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
		const watchlistItems = await res.json()
		const watchlistItemsOnlyShows = watchlistItems.filter((item) => item.type === "show")
		watchlist.set(watchlistItemsOnlyShows)
	} catch (error) {
		watchlistErrorMessage.set(error.message)
	} finally {
		watchlistIsLoading.set(false)
	}
}

export async function addShowToWatchlist(traktShowId) {
	try {
		const response = await fetch("/api/trakt/watchlist", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				shows: [{ ids: { trakt: traktShowId } }],
			}),
		})
		const data = await response.json()
		if (!response.ok) {
			return { ok: false, message: data.error ?? "Request failed" }
		}
		if (data.added?.shows) {
			await loadWatchlist()
			return { ok: true, status: "added" }
		} else if (data.existing?.shows) {
			return { ok: true, status: "existing" }
		}
		console.warn("Unexpected response:", data)
		return { ok: false, message: "Unexpected response" }
	} catch (error) {
		return { ok: false, message: error.message }
	}
}

export async function removeShowFromWatchlist(traktShowId) {
	try {
		const response = await fetch("/api/trakt/watchlist", {
			method: "DELETE",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				shows: [{ ids: { trakt: traktShowId } }],
			}),
		})
		const data = await response.json()
		if (!response.ok) {
			return { ok: false, message: data.error ?? "Request failed" }
		}
		if (data.deleted?.shows) {
			await loadWatchlist()
			return { ok: true, status: "removed" }
		} else if (data.not_found?.shows) {
			return { ok: true, status: "not_found" }
		}
		console.warn("Unexpected response:", data)
		return { ok: false, message: "Unexpected response" }
	} catch (error) {
		return { ok: false, message: error.message }
	}
}

export async function moveShowToTracklist(traktShowId) {
	await addShowToTracklist(traktShowId)
	await delay(1100)
	await removeShowFromWatchlist(traktShowId)
}
