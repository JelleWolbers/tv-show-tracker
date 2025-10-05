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
	}
}

// export async function loadProgressForTrackList() {
// 	const list = get(tracklist)
// 	const updatedTrackList = await Promise.all(
// 		list.map(async (item) => {
// 			try {
// 				const res = await fetch(`https://api.trakt.tv/shows/${item.show.ids.slug}/progress/watched?hidden=false&specials=false&count_specials=true`, {
// 					headers: {
// 						"Content-Type": "application/json",
// 						"trakt-api-version": "2",
// 						"trakt-api-key": import.meta.env.VITE_TRAKT_CLIENT_ID,
// 					},
// 				})
// 				if (!res.ok) {
// 					console.error(`Failed to fetch progress for ${item.show.title}. Status: ${res.status}`)
// 					return { ...item, progress: null }
// 				}
// 				const progressData = await res.json()
// 				return { ...item, progress: progressData }
// 			} catch (error) {
// 				console.error(`Error fetching progress for ${item.show.title}: `, error)
// 				return { ...item, progress: null }
// 			}
// 		}),
// 	)
// 	tracklist.set(updatedTrackList)
// }
