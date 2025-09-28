<script>
	import { watchlist, watchlistIsLoading, watchlistErrorMessage } from "$lib/stores/watchlist.svelte.js"
</script>

<h1 class="p-4 text-3xl">Watchlist</h1>

<div class="p-4">
	{#if $watchlistIsLoading}
		<p>Loading...</p>
	{:else if $watchlistErrorMessage}
		<p class="text-red-600">Error: {$watchlistErrorMessage}</p>
		<p>You can log in on the profile page</p>
	{:else if $watchlist.length}
		<div class="flex flex-col gap-4">
			{#each $watchlist as watchlistItem}
				<div class="flex gap-2">
					<div>{watchlistItem.rank}</div>
					<div>{watchlistItem.show.title}</div>
					<div>({watchlistItem.show.year})</div>
				</div>
			{/each}
		</div>
	{:else}
		<p>No TV Shows in your watchlist</p>
	{/if}
</div>
