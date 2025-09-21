import { writable } from "svelte/store"

export const profile = writable(null)
export const profileIsLoading = writable(false)
export const profileErrorMessage = writable(null)

export async function loadProfile() {
	profileIsLoading.set(true)
	profileErrorMessage.set(null)
	try {
		const res = await fetch("/api/trakt/profile")
		if (!res.ok) {
			const errorObjectOrEmptyObject = await res.json().catch(() => ({})) // in case the server does not return JSON at all
			profileErrorMessage.set(errorObjectOrEmptyObject.error ?? `Server error (${res.status})`)
			return
		}
		profile.set(await res.json())
	} catch (error) {
		profileErrorMessage.set(error.message)
	} finally {
		profileIsLoading.set(false)
	}
}
