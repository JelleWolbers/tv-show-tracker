<script>
	import Button from "$lib/components/Button.svelte"
	import MediaCard from "$lib/components/MediaCard.svelte"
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

	async function markEpisodeAsNotWatched(traktEpisodeId) {
		try {
			const response = await fetch("/api/trakt/progress", {
				method: "DELETE",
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

			if (data.deleted?.episodes) {
				temporarilyShowStatusMessage(`Episode marked as not watched!`)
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
					<Button type="remove" onclick={() => removeShowFromTracklist(tracklistItem.show.ids.trakt)}></Button>
				</div>
				<div class="absolute top-0 right-0 -mt-1 -mr-2">
					<Button type="move-left" onclick={() => moveShowToWatchlist(tracklistItem.show.ids.trakt)}></Button>
				</div>
				<div class="flex grow flex-col overflow-hidden">
					<div class="truncate p-2 text-center text-lg font-bold">{tracklistItem.show.title}</div>
					{#if tracklistItem.progress?.next_episode}
						<div class="flex items-center justify-center gap-2 p-2">
							<Button type="previous" onclick={() => markEpisodeAsNotWatched(tracklistItem.progress?.last_episode?.ids.trakt)}></Button>
							<div>S{pad(tracklistItem.progress?.next_episode?.season)}E{pad(tracklistItem.progress?.next_episode?.number)}</div>
							<Button type="next" onclick={() => markEpisodeAsWatched(tracklistItem.progress?.next_episode?.ids.trakt)}></Button>
						</div>
						<div class="grow">
							<div class="truncate p-1 text-center">{tracklistItem.progress?.next_episode?.title}</div>
							<div class="p-1 text-center text-xs">{tracklistItem.progress?.next_episode?.overview}</div>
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
