<script>
	import { onMount } from "svelte"

	let user = null

	onMount(async () => {
		const res = await fetch("/api/trakt/me")
		if (res.ok) {
			user = await res.json()
		} else {
			user = null
		}
	})
</script>

<h1>Search</h1>

{#if user}
	<p>User: {JSON.stringify(user)}</p>
{:else}
	<p>Not logged in</p>
{/if}
