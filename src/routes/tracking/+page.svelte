<script>
	import { onMount } from "svelte"
	import { page } from "$app/stores"

	// const showTitles = ["Peaky Blinders", "Breaking Bad", "Chernobyl", "Game of Thrones", "Game of Thrones", "Game of Thrones"]

	let trackingListItems = null
	let loading = true
	let error = null

	onMount(async () => {
		try {
			const res = await fetch(`/api/trakt/tracking`)
			if (!res.ok) {
				const err = await res.json().catch(() => ({})) // in case response is not JSON
				error = err.error ?? `Server error (${res.status})`
				return
			}
			trackingListItems = await res.json()
			trackingListItems = trackingListItems.filter((item) => item.type === "show")
		} catch (err) {
			error = err.message
		} finally {
			loading = false
		}
	})
</script>

<h1 class="p-4 text-3xl">Tracking</h1>

<div class="p-4">
	{#if loading}
		<p>Loading...</p>
	{:else if error}
		<p class="text-red-600">Error: {error}</p>
	{:else if $page.data.loggedIn}
		<div class="flex flex-col gap-4">
			{#each trackingListItems as trackingListItem}
				<div class="flex gap-2">
					<div>{trackingListItem.rank}</div>
					<div>{trackingListItem.show.title}</div>
				</div>
			{/each}
		</div>
	{:else}
		<div class="py-2">
			<p>You're logged out. Please go to the <a href="/profile" class="cursor-pointer rounded bg-purple-700 px-2 py-1"> profile page </a> to log in.</p>
		</div>
	{/if}
</div>

<!-- <div class="flex flex-col gap-2">
	{#each showTitles as showTitle}
		<div class="relative w-full overflow-hidden rounded">
			<img src="https://placehold.co/600x400/AAA/AAA/png" alt={showTitle} class="h-full w-full object-cover" />
			<div class="absolute inset-0 flex flex-col items-center justify-around bg-black/40">
				<div class="p-4 text-3xl font-bold text-white">{showTitle}</div>
				<div class="flex flex-col items-center p-4 text-xl font-bold text-white">
					<div>S01E01</div>
					<div>Pizza Time</div>
				</div>
				<div class="absolute left-0 cursor-pointer p-2">
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-8">
						<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
					</svg>
				</div>
				<div class="absolute right-0 cursor-pointer p-2">
					<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-8">
						<path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
					</svg>
				</div>
			</div>
		</div>
	{/each}
</div> -->
