<script>
	import { page } from "$app/stores"
	import { onMount } from "svelte"

	onMount(async () => {
		const code = $page.url.searchParams.get("code")
		if (!code) return

		const res = await fetch("/api/trakt", {
			method: "POST",
			body: JSON.stringify({ code }),
			headers: { "Content-Type": "application/json" },
		})

		const data = await res.json()
		localStorage.setItem("trakt_token", data.access_token)
		localStorage.setItem("trakt_refresh", data.refresh_token)
		window.location.href = "/track"
	})
</script>

<p>Logging in with Trakt...</p>
