<script>
	import { searchShows, searchQuery, searchResults, searchIsLoading, searchErrorMessage } from "$lib/stores/search.svelte.js"

	function handleKeydown(event) {
		if (event.key === "Enter") searchShows()
	}
</script>

<h1 class="p-4 text-3xl">Search</h1>

<div class="p-2">
	<input type="text" placeholder="Search shows..." bind:value={$searchQuery} onkeydown={handleKeydown} class="w-full rounded bg-gray-100 p-2 text-gray-900" />
</div>

<div class="p-2">
	{#if $searchIsLoading}
		<p>Loading...</p>
	{:else if $searchErrorMessage}
		<p class="text-red-600">Error: {$searchErrorMessage}</p>
		<p>You can log in on the profile page</p>
	{:else if $searchResults.length}
		<div class="flex flex-col gap-2">
			{#each $searchResults as searchResult}
				<div class="flex h-32 w-full overflow-hidden rounded border">
					<img src={`https://${searchResult.show.images.poster}`} alt={`${searchResult.show.title} poster image`} class="w-32 border-r object-cover" />
					<div class="flex grow flex-col justify-around overflow-hidden">
						<div class="p-2 text-center text-lg font-bold">{searchResult.show.title}</div>
						<div class="flex justify-center gap-2 p-2">
							<div class="flex cursor-pointer items-center gap-1 rounded-full bg-cyan-600 px-2 py-1">
								<div>Add to</div>
								<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
									<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
								</svg>
							</div>
							<div class="flex cursor-pointer items-center gap-1 rounded-full bg-cyan-600 px-2 py-1">
								<div>Add to</div>
								<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
									<path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
								</svg>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<p>No results</p>
	{/if}
</div>
