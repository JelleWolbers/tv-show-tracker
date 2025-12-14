<script>
	import MediaCard from "$lib/components/MediaCard.svelte"
	import Button from "$lib/components/Button.svelte"
	import { loadWatchlist, watchlist, watchlistIsLoading, watchlistErrorMessage, removeShowFromWatchlist, moveShowToTracklist } from "$lib/stores/watchlist.svelte.js"

	async function handleRemoveShowFromWatchlist(traktShowId) {
		const result = await removeShowFromWatchlist(traktShowId)
		if (!result.ok) {
			temporarilyShowStatusMessage(`Error: ${result.message}`)
			return
		}
		switch (result.status) {
			case "removed":
				temporarilyShowStatusMessage("Removed from watchlist!")
				break
			case "not_found":
				temporarilyShowStatusMessage("Show not found")
				break
		}
	}

	async function handleMoveShowToTracklist(traktShowId) {
		await moveShowToTracklist(traktShowId)
		temporarilyShowStatusMessage("Moved show to tracklist!")
	}

	function temporarilyShowStatusMessage(message, duration = 3000) {
		temporaryStatusMessage = message
		setTimeout(() => {
			temporaryStatusMessage = ""
		}, duration)
	}

	let temporaryStatusMessage = ""
</script>

{#if temporaryStatusMessage}
	<div class="fixed top-0 right-0 left-0 z-50">
		<div class="bg-yellow-600 p-4 text-center text-lg font-bold">{temporaryStatusMessage}</div>
	</div>
{/if}

<h1 class="p-4 text-3xl">Watchlist</h1>

{#if $watchlistIsLoading}
	<p>Loading...</p>
{:else if $watchlistErrorMessage}
	<p class="text-red-600">Error: {$watchlistErrorMessage}</p>
	<p>You can log in on the profile page</p>
{:else if $watchlist.length}
	<div class="flex flex-col gap-2">
		{#each $watchlist as watchlistItem}
			<MediaCard height="6rem" imageSrc={`https://${watchlistItem.show.images.poster}`} imageAlt={`${watchlistItem.show.title} poster image`}>
				<div class="absolute top-0 left-0 -mt-1 -ml-2">
					<Button type="remove" onclick={() => handleRemoveShowFromWatchlist(watchlistItem.show.ids.trakt)}></Button>
				</div>
				<div class="absolute top-0 right-0 -mt-1 -mr-2">
					<Button type="move-right" onclick={() => handleMoveShowToTracklist(watchlistItem.show.ids.trakt)}></Button>
				</div>
				<div class="flex grow flex-col justify-center overflow-hidden">
					<div class="p-2 text-center text-lg font-bold">{watchlistItem.show.title}</div>
				</div>
			</MediaCard>
		{/each}
	</div>
{:else}
	<p>No TV Shows in your watchlist</p>
{/if}
