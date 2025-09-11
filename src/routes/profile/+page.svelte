<script>
	const clientId = import.meta.env.VITE_TRAKT_CLIENT_ID
	const redirectUri = "http://localhost:5173/auth/callback"
	const authUrl = `https://trakt.tv/oauth/authorize?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}`

	const loginWithTrakt = () => {
		window.location.href = authUrl
	}
</script>

<h1>Profile</h1>

<button on:click={loginWithTrakt} class="cursor-pointer rounded bg-red-500 p-2">Authorize with Trakt</button>
