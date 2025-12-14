<script>
	import Button from "$lib/components/Button.svelte"
	import MediaCard from "$lib/components/MediaCard.svelte"
	import { loadTracklist, tracklist, tracklistIsLoading, tracklistErrorMessage, removeShowFromTracklist, moveShowToWatchlist, markEpisodeAsWatched, markEpisodeAsNotWatched } from "$lib/stores/tracklist.svelte.js"

	async function handleRemoveShowFromTracklist(traktShowId) {
		const result = await removeShowFromTracklist(traktShowId)
		if (!result.ok) {
			temporarilyShowStatusMessage(`Error: ${result.message}`)
			return
		}
		switch (result.status) {
			case "removed":
				temporarilyShowStatusMessage("Removed from tracklist!")
				break
			case "not_found":
				temporarilyShowStatusMessage("Show not found")
				break
		}
	}

	async function handleMoveShowToWatchlist(traktShowId) {
		await moveShowToWatchlist(traktShowId)
		temporarilyShowStatusMessage("Moved show to watchlist!")
	}

	async function handleMarkEpisodeAsWatched(traktEpisodeId) {
		const result = await markEpisodeAsWatched(traktEpisodeId)
		if (!result.ok) {
			temporarilyShowStatusMessage(`Error: ${result.message}`)
			return
		}
		switch (result.status) {
			case "marked_watched":
				temporarilyShowStatusMessage("Episode marked as watched!")
				break
			case "not_found":
				temporarilyShowStatusMessage("Episode not found")
				break
		}
	}

	async function handleMarkEpisodeAsNotWatched(traktEpisodeId) {
		const result = await markEpisodeAsNotWatched(traktEpisodeId)
		if (!result.ok) {
			temporarilyShowStatusMessage(`Error: ${result.message}`)
			return
		}
		switch (result.status) {
			case "marked_not_watched":
				temporarilyShowStatusMessage("Episode marked as not watched!")
				break
			case "not_found":
				temporarilyShowStatusMessage("Episode not found")
				break
		}
	}

	function temporarilyShowStatusMessage(message, duration = 3000) {
		temporaryStatusMessage = message
		setTimeout(() => {
			temporaryStatusMessage = ""
		}, duration)
	}

	let temporaryStatusMessage = ""

	function pad(number) {
		return number < 10 ? "0" + number : number
	}
</script>

{#if temporaryStatusMessage}
	<div class="fixed top-0 right-0 left-0 z-50">
		<div class="bg-yellow-600 p-4 text-center text-lg font-bold">{temporaryStatusMessage}</div>
	</div>
{/if}

<h1 class="p-4 text-3xl">Tracklist</h1>

{#if $tracklistIsLoading}
	<p>Loading...</p>
{:else if $tracklistErrorMessage}
	<p class="text-red-600">Error: {$tracklistErrorMessage}</p>
	<p>You can log in on the profile page</p>
{:else if $tracklist.length}
	<div class="flex flex-col gap-2">
		{#each $tracklist as tracklistItem}
			<MediaCard height="12rem" imageSrc={`https://${tracklistItem.show.images.poster}`} imageAlt={`${tracklistItem.show.title} poster image`}>
				<div class="absolute top-0 left-0 -mt-1 -ml-2">
					<Button type="remove" onclick={() => handleRemoveShowFromTracklist(tracklistItem.show.ids.trakt)}></Button>
				</div>
				<div class="absolute top-0 right-0 -mt-1 -mr-2">
					<Button type="move-left" onclick={() => handleMoveShowToWatchlist(tracklistItem.show.ids.trakt)}></Button>
				</div>
				<div class="flex grow flex-col overflow-hidden">
					<div class="truncate p-2 text-center text-lg font-bold">{tracklistItem.show.title}</div>
					{#if tracklistItem.progress?.next_episode}
						<div class="flex items-center justify-center gap-2 p-2">
							<Button type="previous" onclick={() => handleMarkEpisodeAsNotWatched(tracklistItem.progress?.last_episode?.ids.trakt)}></Button>
							<div>S{pad(tracklistItem.progress?.next_episode?.season)}E{pad(tracklistItem.progress?.next_episode?.number)}</div>
							<Button type="next" onclick={() => handleMarkEpisodeAsWatched(tracklistItem.progress?.next_episode?.ids.trakt)}></Button>
						</div>
						<div class="grow">
							<div class="truncate p-1 text-center">{tracklistItem.progress?.next_episode?.title}</div>
							<div class="line-clamp-4 p-1 text-center text-xs">{tracklistItem.progress?.next_episode?.overview}</div>
						</div>
					{:else}
						<div class="flex items-center justify-center gap-2 p-2">
							<Button type="previous"></Button>
							<div class="p-2 text-center italic">No next episode</div>
						</div>
					{/if}
				</div>
			</MediaCard>
		{/each}
	</div>
{:else}
	<p>No TV Shows in your tracklist</p>
{/if}
