<script>
	import { onMount } from "svelte"
	import { page } from "$app/stores"
	import traktLogo from "$lib/assets/trakt-logo.svg"

	let user = null
	let loading = true
	let error = null

	onMount(async () => {
		try {
			const res = await fetch(`/api/trakt/profile`)
			if (!res.ok) {
				const err = await res.json().catch(() => ({})) // in case response is not JSON
				error = err.error ?? `Server error (${res.status})`
				return
			}
			user = await res.json()
		} catch (err) {
			error = err.message
		} finally {
			loading = false
		}
	})
</script>

<h1 class="p-4 text-3xl">Profile</h1>

<div class="p-4">
	{#if loading}
		<p>Loading...</p>
	{:else if error}
		<p class="text-red-600">Error: {error}</p>
	{:else if $page.data.loggedIn}
		<div class="py-2 text-lg">Welcome, {$page.data.user.username}!</div>
		<div class="py-2">
			<a href="/auth/logout" class="flex cursor-pointer gap-2 rounded bg-purple-700 p-2">
				<img src={traktLogo} alt="trakt logo" class="size-6" />
				<div>Logout</div>
			</a>
		</div>
	{:else}
		<div class="py-2">
			<a href="/auth/login" class="flex cursor-pointer gap-2 rounded bg-purple-700 p-2">
				<img src={traktLogo} alt="trakt logo" class="size-6" />
				<div>Authorize with Trakt.tv</div>
			</a>
		</div>
	{/if}
</div>
