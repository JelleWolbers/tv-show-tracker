<script>
	import "../app.css"
	import { onMount } from "svelte"
	import { page } from "$app/stores"
	import { checkIfUserIsAuthenticated } from "$lib/stores/auth.svelte.js"
	import { loadWatchlist } from "$lib/stores/watchlist.svelte.js"
	import { loadTracklist } from "$lib/stores/tracklist.svelte.js"
	import { loadProfile } from "$lib/stores/profile.svelte.js"
	import favicon from "$lib/assets/favicon.svg"

	let { children } = $props()
	const isPathActive = (path) => $page.url.pathname.startsWith(path)

	onMount(() => {
		checkIfUserIsAuthenticated()
		loadWatchlist()
		loadTracklist()
		loadProfile()
	})
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="flex h-screen w-screen flex-col bg-gray-900 text-gray-100">
	<main class="relative flex-1 overflow-y-auto p-2">
		{@render children?.()}
	</main>

	<footer class="flex h-20 w-full justify-around bg-cyan-600 p-2">
		<a href="/search" class="flex flex-col items-center">
			<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width={isPathActive("/search") ? 2 : 1.5} stroke="currentColor" class="size-6">
				<path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
			</svg>
			<div class:font-bold={isPathActive("/search")}>Search</div>
		</a>
		<a href="/watchlist" class="flex flex-col items-center">
			<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width={isPathActive("/watchlist") ? 2 : 1.5} stroke="currentColor" class="size-6">
				<path stroke-linecap="round" stroke-linejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
			</svg>
			<div class:font-bold={isPathActive("/watchlist")}>Watchlist</div>
		</a>
		<a href="/tracklist" class="flex flex-col items-center">
			<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width={isPathActive("/tracklist") ? 2 : 1.5} stroke="currentColor" class="size-6">
				<path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
			</svg>
			<div class:font-bold={isPathActive("/tracklist")}>Tracklist</div>
		</a>
		<a href="/profile" class="flex flex-col items-center">
			<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width={isPathActive("/profile") ? 2 : 1.5} stroke="currentColor" class="size-6">
				<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
			</svg>
			<div class:font-bold={isPathActive("/profile")}>Profile</div>
		</a>
	</footer>
</div>
