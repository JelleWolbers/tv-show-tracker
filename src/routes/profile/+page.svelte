<script>
	import { onMount } from "svelte"
	import { page } from "$app/stores"
	import traktLogo from "$lib/assets/trakt-logo.svg"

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

<h1 class="p-4 text-3xl">Profile</h1>

<div class="p-4">
	{#if $page.data.loggedIn}
		<div class="py-2 text-lg">Welcome, {$page.data.user.username}!</div>
		<div class="py-2">{JSON.stringify(user)}</div>
		<div class="py-2">
			<a href="/auth/logout" class="flex cursor-pointer gap-2 rounded bg-purple-700 p-2">
				<img src={traktLogo} alt="trakt logo" class="size-6" />
				<div>Logout</div>
			</a>
		</div>
	{:else}
		<div class="py-2">
			<a href="/auth/login" class="flex cursor-pointer gap-2 rounded bg-purple-700 p-2">
				<img src={traktLogo} alt="trakt logo" class="size-6" />
				<div>Authorize with Trakt.tv</div>
			</a>
		</div>
	{/if}
</div>
