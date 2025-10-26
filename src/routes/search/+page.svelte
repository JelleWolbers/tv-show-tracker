<script>
	import Button from "$lib/components/Button.svelte"
	import { searchShows, searchQuery, searchResults, searchIsLoading, searchErrorMessage } from "$lib/stores/search.svelte.js"
	import { loadTracklist } from "$lib/stores/tracklist.svelte.js"
	import { loadWatchlist } from "$lib/stores/watchlist.svelte.js"

	function handleKeydown(event) {
		if (event.key === "Enter") searchShows()
	}

	async function addShowToWatchlist(traktShowId) {
		try {
			const response = await fetch("/api/trakt/watchlist", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					shows: [{ ids: { trakt: traktShowId } }],
				}),
			})

			const data = await response.json()

			if (!response.ok) {
				temporarilyShowStatusMessage(`Error: ${data.error}`)
				return
			}

			if (data.added?.shows) {
				temporarilyShowStatusMessage(`Added to watchlist!`)
			} else if (data.existing?.shows) {
				temporarilyShowStatusMessage(`Show is already on watchlist.`)
			} else {
				temporarilyShowStatusMessage(`Something went wrong..`)
				console.warn(`Something went wrong in data response: `, data)
			}

			loadWatchlist()
		} catch (error) {
			temporarilyShowStatusMessage(`Fetch error: ${error.message}`)
		}
	}

	async function addShowToTracklist(traktShowId) {
		try {
			const response = await fetch("/api/trakt/tracklist", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					shows: [{ ids: { trakt: traktShowId } }],
				}),
			})

			const data = await response.json()

			if (!response.ok) {
				temporarilyShowStatusMessage(`Error: ${data.error}`)
				return
			}

			if (data.added?.shows) {
				temporarilyShowStatusMessage(`Added to tracklist!`)
			} else if (data.existing?.shows) {
				temporarilyShowStatusMessage(`Show is already on tracklist.`)
			} else {
				temporarilyShowStatusMessage(`Something went wrong..`)
				console.warn(`Something went wrong in data response: `, data)
			}

			loadTracklist()
		} catch (error) {
			temporarilyShowStatusMessage(`Fetch error: ${error.message}`)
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

<h1 class="p-4 text-3xl">Search</h1>

<div class="p-2">
	<input type="text" placeholder="Search shows..." bind:value={$searchQuery} onkeydown={handleKeydown} class="w-full rounded bg-gray-100 p-2 text-gray-900" />
</div>

{#if temporaryStatusMessage}
	<div class="p-2">
		<div class="bg-yellow-600 p-2 text-center">{temporaryStatusMessage}</div>
	</div>
{/if}

<div class="p-2">
	{#if $searchIsLoading}
		<p>Loading...</p>
	{:else if $searchErrorMessage}
		<p class="text-red-600">Error: {$searchErrorMessage}</p>
		<p>You can log in on the profile page</p>
	{:else if $searchResults.length}
		<div class="flex flex-col gap-2">
			{#each $searchResults as searchResult}
				<div class="flex h-30 w-full overflow-hidden rounded border bg-neutral-700">
					<img src={`https://${searchResult.show.images.poster}`} alt={`${searchResult.show.title} poster image`} class="w-32 flex-none border-r object-cover" />
					<div class="flex grow flex-col justify-around overflow-hidden">
						<div class="p-2 text-center text-lg font-bold">{searchResult.show.title}</div>
						<div class="flex justify-center gap-2 p-2">
							<Button type="add" onclick={() => addShowToWatchlist(searchResult.show.ids.trakt)}>watchlist</Button>
							<Button type="add" onclick={() => addShowToTracklist(searchResult.show.ids.trakt)}>tracklist</Button>
						</div>
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<p>No results</p>
	{/if}
</div>
