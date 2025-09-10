<script>
	import { onMount } from "svelte"

	let user

	onMount(async () => {
		const token = localStorage.getItem("trakt_token")
		if (!token) return

		const res = await fetch(`/api/trakt/me?token=${token}`)
		user = await res.json()
	})
</script>

<h1>Search</h1>
<p>User: {JSON.stringify(user)}</p>
