import { writable, get } from "svelte/store"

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
