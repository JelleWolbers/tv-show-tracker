<script>
	import MediaCard from "$lib/components/MediaCard.svelte"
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
					<Button type="remove" onclick={() => removeShowFromWatchlist(watchlistItem.show.ids.trakt)}></Button>
				</div>
				<div class="absolute top-0 right-0 -mt-1 -mr-2">
					<Button type="move-right" onclick={() => moveShowToTracklist(watchlistItem.show.ids.trakt)}></Button>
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
