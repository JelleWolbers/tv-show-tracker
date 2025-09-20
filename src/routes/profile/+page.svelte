<script>
	import { user, userIsLoading, userErrorMessage } from "$lib/stores/user.svelte.js"
	import traktLogoUrl from "$lib/assets/trakt-logo.svg"
</script>

<h1 class="p-4 text-3xl">Profile</h1>

<div class="p-4">
	{#if $userIsLoading}
		<p>Loading...</p>
	{:else if $userErrorMessage}
		<p class="text-red-600">Error: {$userErrorMessage}</p>
	{:else}
		<div class="text-lg">Welcome, {$user.username}!</div>
	{/if}
</div>
