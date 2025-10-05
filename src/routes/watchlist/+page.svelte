<script>
	import { watchlist, watchlistIsLoading, watchlistErrorMessage } from "$lib/stores/watchlist.svelte.js"
</script>

<h1 class="p-4 text-3xl">Watchlist</h1>

<div class="p-2">
	{#if $watchlistIsLoading}
		<p>Loading...</p>
	{:else if $watchlistErrorMessage}
		<p class="text-red-600">Error: {$watchlistErrorMessage}</p>
		<p>You can log in on the profile page</p>
	{:else if $watchlist.length}
		<div class="flex flex-col gap-4">
			{#each $watchlist as watchlistItem}
				<div class="flex h-32 w-full overflow-hidden rounded border">
					<img src={`https://${watchlistItem.show.images.poster}`} alt={`${watchlistItem.show.title} poster image`} class="w-32 border-r object-cover" />
					<div class="flex grow flex-col justify-between overflow-hidden">
						<div class="p-2 text-center text-lg font-bold">{watchlistItem.show.title}</div>
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<p>No TV Shows in your watchlist</p>
	{/if}
</div>
