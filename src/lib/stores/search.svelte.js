import { writable, get } from "svelte/store"

export const searchQuery = writable("")
export const searchResults = writable([])
export const searchIsLoading = writable(false)
export const searchErrorMessage = writable(null)

export async function searchShows() {
	const query = get(searchQuery)
	if (!query) {
		searchResults.set([])
		return
	}
	searchIsLoading.set(true)
	searchErrorMessage.set(null)
	try {
		const res = await fetch(`/api/trakt/search?query=${query}`)
		if (!res.ok) {
			const errorObjectOrEmptyObject = await res.json().catch(() => ({})) // in case the server does not return JSON at all
			searchErrorMessage.set(errorObjectOrEmptyObject.error ?? `Server error (${res.status})`)
			searchResults.set([])
			return
		}
		searchResults.set(await res.json())
	} catch (error) {
		searchErrorMessage.set(error.message)
		searchResults.set([])
	} finally {
		searchIsLoading.set(false)
	}
}
