<script>
	import { onMount } from "svelte"
	import { page } from "$app/stores"

	let watchlistItems = null
	let loading = true
	let error = null

	onMount(async () => {
		try {
			const res = await fetch(`/api/trakt/watchlist`)
			if (!res.ok) {
				const err = await res.json().catch(() => ({})) // in case response is not JSON
				error = err.error ?? `Server error (${res.status})`
				return
			}
			watchlistItems = await res.json()
			watchlistItems = watchlistItems.filter((item) => item.type === "show")
		} catch (err) {
			error = err.message
		} finally {
			loading = false
		}
	})
</script>

<h1 class="p-4 text-3xl">Watchlist</h1>

<div class="p-4">
	{#if loading}
		<p>Loading...</p>
	{:else if error}
		<p class="text-red-600">Error: {error}</p>
	{:else if $page.data.loggedIn}
		<div class="flex flex-col gap-4">
			{#each watchlistItems as watchlistItem}
				<div class="flex gap-2">
					<div>{watchlistItem.rank}</div>
					<div>{watchlistItem.show.title}</div>
				</div>
			{/each}
		</div>
	{:else}
		<div class="py-2">
			<p>You're logged out. Please go to the <a href="/profile" class="cursor-pointer rounded bg-purple-700 px-2 py-1"> profile page </a> to log in.</p>
		</div>
	{/if}
</div>
