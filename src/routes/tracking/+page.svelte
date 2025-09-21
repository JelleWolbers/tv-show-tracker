<script>
	import { trackingList, trackingListIsLoading, trackingListErrorMessage } from "$lib/stores/tracking.svelte.js"

	const showTitles = ["Peaky Blinders", "Breaking Bad", "Chernobyl", "Game of Thrones", "Game of Thrones", "Game of Thrones"]
</script>

<h1 class="p-4 text-3xl">Tracking</h1>

<!-- <div class="p-4">
	{#if $trackingListIsLoading}
		<p>Loading...</p>
	{:else if $trackingListErrorMessage}
		<p class="text-red-600">Error: {$trackingListErrorMessage}</p>
	{:else if $trackingList.length}
		<div class="flex flex-col gap-4">
			{#each $trackingList as trackingListItem}
				<div class="flex gap-2">
					<div>{trackingListItem.rank}</div>
					<div>{trackingListItem.show.title}</div>
					<div>({trackingListItem.show.year})</div>
				</div>
			{/each}
		</div>
	{:else}
		<p>No TV Shows in your tracking list</p>
	{/if}
</div> -->

<div class="flex flex-col gap-2">
	{#each showTitles as showTitle}
		<div class="flex h-32 w-full overflow-hidden rounded border">
			<img src="https://placehold.co/600x400/AAA/AAA/png" alt={showTitle} class="w-32 object-cover" />
			<div class="flex grow flex-col justify-between overflow-hidden">
				<div class="truncate p-2 text-center text-xl font-bold">{showTitle}</div>
				<div class="relative flex p-2">
					<div class="grow overflow-hidden">
						<div class="truncate text-lg">S01E01</div>
						<div class="truncate text-lg">The Bear and the Maiden Fair</div>
					</div>
					<div class="flex h-full cursor-pointer items-center hover:text-cyan-600">
						<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-8">
							<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
						</svg>
					</div>
				</div>
			</div>
		</div>
	{/each}
</div>
