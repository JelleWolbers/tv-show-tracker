<script>
	import traktLogo from "$lib/assets/trakt-logo.svg"

	const clientId = import.meta.env.VITE_TRAKT_CLIENT_ID
	const redirectUri = "http://localhost:5173/auth/callback"
	const authUrl = `https://trakt.tv/oauth/authorize?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}`

	const loginWithTrakt = () => {
		window.location.href = authUrl
	}
</script>

<h1>Profile</h1>

<button on:click={loginWithTrakt} class="flex cursor-pointer gap-2 rounded bg-purple-700 p-2">
	<img src={traktLogo} alt="trakt logo" class="size-6" />
	<div>Authorize with Trakt.tv</div>
</button>
