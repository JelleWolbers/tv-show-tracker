<script>
	import Button from "$lib/components/Button.svelte"
	import { loadTracklist } from "$lib/stores/tracklist.svelte.js"
	import { watchlist, watchlistIsLoading, watchlistErrorMessage, loadWatchlist } from "$lib/stores/watchlist.svelte.js"
	import { delay } from "$lib/utils/delay.js"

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
		<div class="flex flex-col gap-2">
			{#each $watchlist as watchlistItem}
				<div class="relative flex h-30 w-full rounded border bg-neutral-700">
					<div class="absolute top-0 left-0 -mt-1 -ml-2">
						<button class="flex size-6 cursor-pointer items-center justify-center rounded-full bg-red-600" onclick={() => removeShowFromWatchlist(watchlistItem.show.ids.trakt)} aria-label="Remove from watchlist">
							<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
								<path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
							</svg>
						</button>
					</div>
					<img src={`https://${watchlistItem.show.images.poster}`} alt={`${watchlistItem.show.title} poster image`} class="w-32 flex-none border-r object-cover" />
					<div class="flex grow flex-col justify-around overflow-hidden">
						<div class="p-2 text-center text-lg font-bold">{watchlistItem.show.title}</div>
						<div class="flex justify-center gap-2 p-2">
							<Button type="move" onclick={() => moveShowToTracklist(watchlistItem.show.ids.trakt)}>tracklist</Button>
						</div>
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<p>No TV Shows in your watchlist</p>
	{/if}
</div>
