import { writable } from "svelte/store"

export const trackingList = writable([])
export const trackingListIsLoading = writable(false)
export const trackingListErrorMessage = writable(null)

export async function loadTracking() {
	trackingListIsLoading.set(true)
	trackingListErrorMessage.set(null)
	try {
		const res = await fetch("/api/trakt/tracking")
		if (!res.ok) {
			const errorObjectOrEmptyObject = await res.json().catch(() => ({})) // in case the server does not return JSON at all
			trackingListErrorMessage.set(errorObjectOrEmptyObject.error ?? `Server error (${res.status})`)
			return
		}
		trackingList.set(await res.json())
	} catch (error) {
		trackingListErrorMessage.set(error.message)
	} finally {
		trackingListIsLoading.set(false)
	}
}
