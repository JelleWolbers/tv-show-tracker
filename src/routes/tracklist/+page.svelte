<script>
	import { tracklist, tracklistIsLoading, tracklistErrorMessage } from "$lib/stores/tracklist.svelte.js"

	function pad(number) {
		return number < 10 ? "0" + number : number
	}
</script>

<h1 class="p-4 text-3xl">Tracklist</h1>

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
					<img src={`https://${tracklistItem.show.images.poster}`} alt={`${tracklistItem.show.title} poster image`} class="w-32 border-r object-cover" />
					<div class="flex grow flex-col justify-between overflow-hidden">
						<div class="truncate p-2 text-center text-lg font-bold">{tracklistItem.show.title}</div>
						{#if tracklistItem.progress?.next_episode}
							<div class="relative flex p-2">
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
							<div class="p-2 italic">No next episode</div>
						{/if}
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<p>No TV Shows in your tracklist</p>
	{/if}
</div>
