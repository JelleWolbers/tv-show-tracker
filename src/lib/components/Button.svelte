<script>
	import PlusIcon from "$lib/assets/PlusIcon.svelte"
	import MinusIcon from "$lib/assets/MinusIcon.svelte"
	import ArrowRightIcon from "$lib/assets/ArrowRightIcon.svelte"
	import CheckIcon from "$lib/assets/CheckIcon.svelte"

	const { children, onclick, type } = $props()

	let IconComponent, colorClass
	switch (type) {
		case "add":
			IconComponent = PlusIcon
			colorClass = "bg-green-600"
			break
		case "remove":
			IconComponent = MinusIcon
			colorClass = "bg-red-600"
			break
		case "move":
			colorClass = "bg-yellow-600"
			IconComponent = ArrowRightIcon
			break
		case "check":
			colorClass = "bg-cyan-600"
			IconComponent = CheckIcon
			break
		default:
			colorClass = "bg-gray-600"
			IconComponent = null
			break
	}
</script>

<button {onclick} class="flex cursor-pointer items-center gap-1 rounded-full px-2 py-1 text-sm {colorClass}">
	{#if IconComponent}
		<IconComponent />
	{/if}
	{@render children?.()}
</button>
