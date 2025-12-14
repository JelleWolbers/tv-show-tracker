import { writable, get } from "svelte/store"
import { addShowToWatchlist } from "$lib/stores/watchlist.svelte"
import { delay } from "$lib/utils/delay"

export const tracklist = writable([])
export const tracklistIsLoading = writable(false)
export const tracklistErrorMessage = writable(null)

export async function loadTracklist() {
	tracklistIsLoading.set(true)
	tracklistErrorMessage.set(null)
	try {
		const res = await fetch("/api/trakt/tracklist")
		if (!res.ok) {
			const errorObjectOrEmptyObject = await res.json().catch(() => ({})) // in case the server does not return JSON at all
			tracklistErrorMessage.set(errorObjectOrEmptyObject.error ?? `Server error (${res.status})`)
			return
		}
		tracklist.set(await res.json())
	} catch (error) {
		tracklistErrorMessage.set(error.message)
	} finally {
		tracklistIsLoading.set(false)
		loadProgressForTrackList()
	}
}

async function loadProgressForTrackList() {
	const tracklistSnapshot = get(tracklist)
	const updatedTrackList = await Promise.all(
		tracklistSnapshot.map(async (tracklistItem) => {
			try {
				const res = await fetch(`/api/trakt/progress?show=${tracklistItem.show.ids.slug}`)
				if (!res.ok) {
					console.error(`Failed to fetch progress for show '${tracklistItem.show.title}'. Status: ${res.status}`)
					return { ...tracklistItem, progress: null }
				}
				const progressData = await res.json()
				return { ...tracklistItem, progress: progressData }
			} catch (error) {
				console.error(`Error fetching progress for show '${tracklistItem.show.title}': `, error)
				return { ...tracklistItem, progress: null }
			}
		}),
	)
	tracklist.set(updatedTrackList)
}

export async function addShowToTracklist(traktShowId) {
	try {
		const response = await fetch("/api/trakt/tracklist", {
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
			await loadTracklist()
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

export async function removeShowFromTracklist(traktShowId) {
	try {
		const response = await fetch("/api/trakt/tracklist", {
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
			await loadTracklist()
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

export async function moveShowToWatchlist(traktShowId) {
	await addShowToWatchlist(traktShowId)
	await delay(1100)
	await removeShowFromTracklist(traktShowId)
}

export async function markEpisodeAsWatched(traktEpisodeId) {
	try {
		const response = await fetch("/api/trakt/progress", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				episodes: [{ ids: { trakt: traktEpisodeId } }],
			}),
		})
		const data = await response.json()
		if (!response.ok) {
			return { ok: false, message: data.error ?? "Request failed" }
		}
		if (data.added?.episodes) {
			await loadTracklist()
			return { ok: true, status: "marked_watched" }
		} else if (data.not_found?.episodes) {
			return { ok: true, status: "not_found" }
		}
		console.warn("Unexpected response:", data)
		return { ok: false, message: "Unexpected response" }
	} catch (error) {
		return { ok: false, message: error.message }
	}
}

export async function markEpisodeAsNotWatched(traktEpisodeId) {
	try {
		const response = await fetch("/api/trakt/progress", {
			method: "DELETE",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				episodes: [{ ids: { trakt: traktEpisodeId } }],
			}),
		})
		const data = await response.json()
		if (!response.ok) {
			return { ok: false, message: data.error ?? "Request failed" }
		}
		if (data.deleted?.episodes) {
			await loadTracklist()
			return { ok: true, status: "marked_not_watched" }
		} else if (data.not_found?.episodes) {
			return { ok: true, status: "not_found" }
		}
		console.warn("Unexpected response:", data)
		return { ok: false, message: "Unexpected response" }
	} catch (error) {
		return { ok: false, message: error.message }
	}
}
