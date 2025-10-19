<script>
	import { loadWatchlist, watchlist, watchlistIsLoading, watchlistErrorMessage } from "$lib/stores/watchlist.svelte.js"
	import { loadTracklist } from "$lib/stores/tracklist.svelte.js"
	import Button from "$lib/components/Button.svelte"

	async function moveShowToTracklist(traktShowId) {
		await addShowToTracklist(traktShowId)
		await delay(1100)
		await removeShowFromWatchlist(traktShowId)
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

	async function removeShowFromWatchlist(traktShowId) {
		try {
			const response = await fetch("/api/trakt/watchlist", {
				method: "DELETE",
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

			if (data.deleted?.shows) {
				temporarilyShowStatusMessage(`Removed from watchlist!`)
			} else if (data.not_found?.shows) {
				temporarilyShowStatusMessage(`Show not found.`)
			} else {
				temporarilyShowStatusMessage(`Something went wrong..`)
				console.warn(`Something went wrong in data response: `, data)
			}

			loadWatchlist()
		} catch (error) {
			temporarilyShowStatusMessage(`Fetch error: ${error.message}`)
		}
	}

	async function delay(ms) {
		return new Promise((resolve) => setTimeout(resolve, ms))
	}

	function temporarilyShowStatusMessage(message, duration = 3000) {
		temporaryStatusMessage = message
		setTimeout(() => {
			temporaryStatusMessage = ""
		}, duration)
	}

	let temporaryStatusMessage = ""
</script>

<h1 class="p-4 text-3xl">Watchlist</h1>

{#if temporaryStatusMessage}
	<div class="p-2">
		<div class="bg-yellow-600 p-2 text-center">{temporaryStatusMessage}</div>
	</div>
{/if}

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
					<img src={`https://${watchlistItem.show.images.poster}`} alt={`${watchlistItem.show.title} poster image`} class="w-32 border-r object-top" />
					<div class="flex grow flex-col justify-around overflow-hidden">
						<div class="p-2 text-center text-lg font-bold">{watchlistItem.show.title}</div>
						<div class="flex justify-center gap-2 p-2">
							<Button type="move" onclick={() => moveShowToTracklist(watchlistItem.show.ids.trakt)}>tracklist</Button>
							<Button type="remove" onclick={() => removeShowFromWatchlist(watchlistItem.show.ids.trakt)}>watchlist</Button>
						</div>
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<p>No TV Shows in your watchlist</p>
	{/if}
</div>
