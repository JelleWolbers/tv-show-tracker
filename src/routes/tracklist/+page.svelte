<script>
	import Button from "$lib/components/Button.svelte"
	import { tracklist, tracklistIsLoading, tracklistErrorMessage, loadTracklist } from "$lib/stores/tracklist.svelte.js"
	import { loadWatchlist } from "$lib/stores/watchlist.svelte"
	import { delay } from "$lib/utils/delay"

	async function moveShowToWatchlist(traktShowId) {
		await addShowToWatchlist(traktShowId)
		await delay(1100)
		await removeShowFromTracklist(traktShowId)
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

	async function removeShowFromTracklist(traktShowId) {
		try {
			const response = await fetch("/api/trakt/tracklist", {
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
				temporarilyShowStatusMessage(`Removed from tracklist!`)
			} else if (data.not_found?.shows) {
				temporarilyShowStatusMessage(`Show not found.`)
			} else {
				temporarilyShowStatusMessage(`Something went wrong..`)
				console.warn(`Something went wrong in data response: `, data)
			}

			loadTracklist()
		} catch (error) {
			temporarilyShowStatusMessage(`Fetch error: ${error.message}`)
		}
	}

	async function markEpisodeAsWatched(traktEpisodeId) {
		try {
			const response = await fetch("/api/trakt/progress", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					episodes: [{ ids: { trakt: traktEpisodeId } }],
				}),
			})

			const data = await response.json()

			if (!response.ok) {
				temporarilyShowStatusMessage(`Error: ${data.error}`)
				return
			}

			if (data.added?.episodes) {
				temporarilyShowStatusMessage(`Episode marked as watched!`)
			} else if (data.not_found?.episodes) {
				temporarilyShowStatusMessage(`Episode not found.`)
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

	function pad(number) {
		return number < 10 ? "0" + number : number
	}
</script>

<h1 class="p-4 text-3xl">Tracklist</h1>

{#if temporaryStatusMessage}
	<div class="p-2">
		<div class="bg-yellow-600 p-2 text-center">{temporaryStatusMessage}</div>
	</div>
{/if}

<div class="p-2">
	{#if $tracklistIsLoading}
		<p>Loading...</p>
	{:else if $tracklistErrorMessage}
		<p class="text-red-600">Error: {$tracklistErrorMessage}</p>
		<p>You can log in on the profile page</p>
	{:else if $tracklist.length}
		<div class="flex flex-col gap-2">
			{#each $tracklist as tracklistItem}
				<div class="flex h-32 w-full overflow-hidden rounded border">
					<img src={`https://${tracklistItem.show.images.poster}`} alt={`${tracklistItem.show.title} poster image`} class="w-32 border-r object-top" />
					<div class="flex grow flex-col justify-around overflow-hidden">
						<div class="truncate p-1 text-center text-lg font-bold">{tracklistItem.show.title}</div>
						{#if tracklistItem.progress?.next_episode}
							<div class="relative flex p-1">
								<div class="grow overflow-hidden">
									<div class="truncate">S{pad(tracklistItem.progress?.next_episode?.season)}E{pad(tracklistItem.progress?.next_episode?.number)}</div>
									<div class="truncate">{tracklistItem.progress?.next_episode?.title}</div>
								</div>
								<div class="flex h-full cursor-pointer items-center hover:text-cyan-600">
									<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-8">
										<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
									</svg>
								</div>
							</div>
						{:else}
							<div class="p-1 italic">No next episode</div>
						{/if}
						<div class="flex justify-center gap-2 p-1">
							<Button type="remove" onclick={() => removeShowFromTracklist(tracklistItem.show.ids.trakt)}></Button>
							<Button type="move" onclick={() => moveShowToWatchlist(tracklistItem.show.ids.trakt)}>watchlist</Button>
							<Button type="check" onclick={() => markEpisodeAsWatched(tracklistItem.progress?.next_episode?.ids.trakt)}>watched</Button>
						</div>
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<p>No TV Shows in your tracklist</p>
	{/if}
</div>
