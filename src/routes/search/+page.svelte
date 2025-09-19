<script>
	let query = ""
	let results = []
	let loading = false
	let error = null

	async function performSearch() {
		if (!query.trim()) return
		loading = true
		error = null
		try {
			const res = await fetch(`/api/trakt/search?query=${query}`)
			if (!res.ok) {
				const err = await res.json().catch(() => ({})) // in case response is not JSON
				error = err.error ?? `Server error (${res.status})`
				return
			}
			results = await res.json()
		} catch (err) {
			error = err.message
		} finally {
			loading = false
		}
	}

	function handleKeydown(event) {
		if (event.key === "Enter") performSearch()
	}
</script>

<h1 class="p-4 text-3xl">Search</h1>

<div class="p-4">
	<input type="text" placeholder="Search shows..." bind:value={query} on:keydown={handleKeydown} class="w-full rounded bg-gray-100 p-2 text-gray-900" />
</div>

<div class="p-4">
	{#if loading}
		<p>Loading...</p>
	{:else if error}
		<p class="text-red-600">Error: {error}</p>
	{:else if results.length > 0}
		<ul class="space-y-2">
			{#each results as result}
				<li class="rounded border p-2">
					<strong>{result.show.title}</strong> ({result.show.year})
				</li>
			{/each}
		</ul>
	{:else}
		<p class="text-gray-500 italic">No results</p>
	{/if}
</div>
