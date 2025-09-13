<script>
	import { onMount } from "svelte"

	let watchlistItems = null

	onMount(async () => {
		const res = await fetch("/api/trakt/watchlist")
		if (res.ok) {
			watchlistItems = await res.json()
			watchlistItems = watchlistItems.filter((item) => item.type === "show")
		} else {
			watchlistItems = null
		}
	})
</script>

<h1 class="p-4 text-3xl">Watchlist</h1>

<div class="flex flex-col gap-4">
	{#each watchlistItems as watchlistItem}
		<div class="flex gap-2">
			<div>{watchlistItem.rank}</div>
			<div>{watchlistItem.show.title}</div>
		</div>
	{/each}
</div>
