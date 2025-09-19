import { writable } from "svelte/store"

export const user = writable(null)
export const userIsLoading = writable(false)
export const userErrorMessage = writable(null)

export async function loadUser() {
	userIsLoading.set(true)
	userErrorMessage.set(null)
	try {
		const res = await fetch("/api/trakt/profile")
		if (!res.ok) {
			const errorObjectOrEmptyObject = await res.json().catch(() => ({})) // in case the server does not return JSON at all
			userErrorMessage.set(errorObjectOrEmptyObject.error ?? `Server error (${res.status})`)
			return
		}
		user.set(await res.json())
	} catch (error) {
		userErrorMessage.set(error.message)
	} finally {
		userIsLoading.set(false)
	}
}
