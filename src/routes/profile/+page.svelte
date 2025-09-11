<script>
	import { page } from "$app/stores"
	import traktLogo from "$lib/assets/trakt-logo.svg"
</script>

<h1 class="p-4 text-3xl">Profile</h1>

<div class="p-4">
	{#if $page.data.loggedIn}
		<div class="py-2 text-lg">Welcome, {$page.data.user.username}!</div>
		<a href="/auth/logout" class="flex cursor-pointer gap-2 rounded bg-purple-700 p-2">
			<img src={traktLogo} alt="trakt logo" class="size-6" />
			<div>Logout</div>
		</a>
	{:else}
		<a href="/auth/login" class="flex cursor-pointer gap-2 rounded bg-purple-700 p-2">
			<img src={traktLogo} alt="trakt logo" class="size-6" />
			<div>Authorize with Trakt.tv</div>
		</a>
	{/if}
</div>
