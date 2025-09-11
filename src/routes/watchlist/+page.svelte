<script>
	import { onMount } from "svelte"

	let watchlist = null

	onMount(async () => {
		const res = await fetch("/api/trakt/watchlist")
		if (res.ok) {
			watchlist = await res.json()
		} else {
			watchlist = null
		}
	})
</script>

<h1 class="p-4 text-3xl">Watchlist</h1>

<div class="flex gap-2">
	{#each watchlist as watchlistItem}
		<div>{watchlistItem.rank}</div>
		<div>{watchlistItem.show.title}</div>
	{/each}
</div>
