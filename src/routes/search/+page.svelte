<script>
	import MediaCard from "$lib/components/MediaCard.svelte"
	import Button from "$lib/components/Button.svelte"
	import { searchShows, searchQuery, searchResults, searchIsLoading, searchErrorMessage } from "$lib/stores/search.svelte.js"
	import { loadWatchlist, addShowToWatchlist } from "$lib/stores/watchlist.svelte.js"
	import { loadTracklist, addShowToTracklist } from "$lib/stores/tracklist.svelte.js"

	function handleKeydown(event) {
		if (event.key === "Enter") searchShows()
	}

	async function handleAddShowToWatchlist(traktShowId) {
		const result = await addShowToWatchlist(traktShowId)
		if (!result.ok) {
			temporarilyShowStatusMessage(`Error: ${result.message}`)
			return
		}
		switch (result.status) {
			case "added":
				temporarilyShowStatusMessage("Added to watchlist!")
				break
			case "existing":
				temporarilyShowStatusMessage("Already on your watchlist")
				break
		}
	}

	async function handleAddShowToTracklist(traktShowId) {
		const result = await addShowToTracklist(traktShowId)
		if (!result.ok) {
			temporarilyShowStatusMessage(`Error: ${result.message}`)
			return
		}
		switch (result.status) {
			case "added":
				temporarilyShowStatusMessage("Added to tracklist!")
				break
			case "existing":
				temporarilyShowStatusMessage("Already on your tracklist")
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
</script>

{#if temporaryStatusMessage}
	<div class="fixed top-0 right-0 left-0 z-50">
		<div class="bg-yellow-600 p-4 text-center text-lg font-bold">{temporaryStatusMessage}</div>
	</div>
{/if}

<h1 class="p-4 text-3xl">Search</h1>

<div class="p-2 pb-4">
	<input type="text" placeholder="Search shows..." bind:value={$searchQuery} onkeydown={handleKeydown} class="w-full rounded bg-gray-100 p-2 text-gray-900" />
</div>

{#if $searchIsLoading}
	<p>Loading...</p>
{:else if $searchErrorMessage}
	<p class="text-red-600">Error: {$searchErrorMessage}</p>
	<p>You can log in on the profile page</p>
{:else if $searchResults.length}
	<div class="flex flex-col gap-2">
		{#each $searchResults as searchResult}
			<MediaCard height="8rem" imageSrc={`https://${searchResult.show.images.poster}`} imageAlt={`${searchResult.show.title} poster image`}>
				<div class="flex grow flex-col justify-around overflow-hidden">
					<div class="p-2 text-center text-lg font-bold">{searchResult.show.title}</div>
					<div class="flex justify-center gap-2 p-2">
						<Button type="add" onclick={() => handleAddShowToWatchlist(searchResult.show.ids.trakt)}>watchlist</Button>
						<Button type="add" onclick={() => handleAddShowToTracklist(searchResult.show.ids.trakt)}>tracklist</Button>
					</div>
				</div>
			</MediaCard>
		{/each}
	</div>
{:else}
	<p>No results</p>
{/if}
