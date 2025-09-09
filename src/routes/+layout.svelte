<script>
	import "../app.css"
	import { page } from "$app/stores"
	import favicon from "$lib/assets/favicon.svg"

	let { children } = $props()
	const isActive = (path) => $page.url.pathname.startsWith(path)
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="flex min-h-screen w-screen flex-col bg-gray-900 text-gray-100">
	<main class="p-2">{@render children?.()}</main>

	<footer class="fixed bottom-0 flex w-full justify-around bg-cyan-600">
		<a href="/search" class="m-2 rounded px-2 py-1" class:font-extrabold={isActive("/search")}> Search </a>
		<a href="/watchlist" class="m-2 rounded px-2 py-1" class:font-extrabold={isActive("/watchlist")}> Watchlist </a>
		<a href="/track" class="m-2 rounded px-2 py-1" class:font-extrabold={isActive("/track")}> Track </a>
		<a href="/profile" class="m-2 rounded px-2 py-1" class:font-extrabold={isActive("/profile")}> Profile </a>
	</footer>
</div>
