<script>
	import PlusIcon from "$lib/assets/PlusIcon.svelte"

	const { children, icon, onclick } = $props()

	let IconComponent
	switch (icon) {
		case "plus":
			IconComponent = PlusIcon
			break
		default:
			IconComponent = null
			break
	}
</script>

<button {onclick} class="flex cursor-pointer items-center gap-1 rounded-full bg-cyan-600 px-2 py-1">
	{#if IconComponent}
		<IconComponent />
	{/if}
	<div class="text-sm">{@render children?.()}</div>
</button>
