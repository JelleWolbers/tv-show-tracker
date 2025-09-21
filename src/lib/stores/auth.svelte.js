import { writable } from "svelte/store"

export const userIsLoggedIn = writable(false)
export const userAuthenticationIsLoading = writable(true)
export const userAuthenticationErrorMessage = writable(null)

export async function checkIfUserIsAuthenticated() {
	userAuthenticationIsLoading.set(true)
	userAuthenticationErrorMessage.set(null)
	try {
		const res = await fetch("/api/trakt/profile")
		if (!res.ok) {
			userIsLoggedIn.set(false)
			const errorObjectOrEmptyObject = await res.json().catch(() => ({})) // in case the server does not return JSON at all
			userAuthenticationErrorMessage.set(errorObjectOrEmptyObject.error ?? `Server error (${res.status})`)
			return
		}
		userIsLoggedIn.set(true)
	} catch (error) {
		userIsLoggedIn.set(false)
		userAuthenticationErrorMessage.set(error.message)
	} finally {
		userAuthenticationIsLoading.set(false)
	}
}

export function login() {
	window.location.href = "/auth/login"
}

export function logout() {
	userIsLoggedIn.set(false)
	window.location.href = "/auth/logout"
}
