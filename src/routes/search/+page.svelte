<script>
	import { searchShows, searchQuery, searchResults, searchIsLoading, searchErrorMessage } from "$lib/stores/search.svelte.js"

	function handleKeydown(event) {
		if (event.key === "Enter") searchShows()
	}
</script>

<h1 class="p-4 text-3xl">Search</h1>

<div class="p-4">
	<input type="text" placeholder="Search shows..." bind:value={$searchQuery} onkeydown={handleKeydown} class="w-full rounded bg-gray-100 p-2 text-gray-900" />
</div>

<div class="p-4">
	{#if $searchIsLoading}
		<p>Loading...</p>
	{:else if $searchErrorMessage}
		<p class="text-red-600">Error: {$searchErrorMessage}</p>
		<p>You can log in on the profile page</p>
	{:else if $searchResults.length}
		<div class="flex flex-col gap-4">
			{#each $searchResults as searchResult}
				<div class="flex gap-2">
					<div>{searchResult.show.title}</div>
					<div>({searchResult.show.year})</div>
				</div>
			{/each}
		</div>
	{:else}
		<p>No results</p>
	{/if}
</div>
