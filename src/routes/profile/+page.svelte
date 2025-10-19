<script>
	import traktLogoUrl from "$lib/assets/trakt-logo.svg"
	import { userIsLoggedIn, login, logout } from "$lib/stores/auth.svelte.js"
	import { profile, profileIsLoading } from "$lib/stores/profile.svelte.js"
</script>

<h1 class="p-4 text-3xl">Profile</h1>

<div class="p-4">
	{#if $profileIsLoading}
		<p>Loading...</p>
	{:else if $userIsLoggedIn}
		<p class="pb-4 text-green-600">Welcome {$profile.username}</p>
		<button onclick={logout} class="flex cursor-pointer gap-2 rounded bg-purple-700 p-2">
			<img src={traktLogoUrl} alt="Trakt logo" class="size-6" />
			<div>Logout</div>
		</button>
	{:else}
		<p class="pb-4 text-red-600">You are not logged in.</p>
		<button onclick={login} class="flex cursor-pointer gap-2 rounded bg-purple-700 p-2">
			<img src={traktLogoUrl} alt="Trakt logo" class="size-6" />
			<div>Login with Trakt.tv</div>
		</button>
	{/if}
</div>
