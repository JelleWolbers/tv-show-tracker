<script>
	import { onMount } from "svelte"
	import PlusIcon from "$lib/assets/PlusIcon.svelte"
	import MinusIcon from "$lib/assets/MinusIcon.svelte"
	import CrossIcon from "$lib/assets/CrossIcon.svelte"
	import ArrowLeftIcon from "$lib/assets/ArrowLeftIcon.svelte"
	import ArrowRightIcon from "$lib/assets/ArrowRightIcon.svelte"
	import CheckIcon from "$lib/assets/CheckIcon.svelte"
	import ChevronLeftIcon from "$lib/assets/ChevronLeftIcon.svelte"
	import ChevronRightIcon from "$lib/assets/ChevronRightIcon.svelte"
	import ThreeBarsIcon from "$lib/assets/ThreeBarsIcon.svelte"

	const { children, onclick, type } = $props()

	let IconComponent = $state()
	let colorClass = $state()

	switch (type) {
		case "add":
			IconComponent = PlusIcon
			colorClass = "bg-green-600"
			break
		case "remove":
			IconComponent = CrossIcon
			colorClass = "bg-red-600"
			break
		case "move-right":
			colorClass = "bg-yellow-600"
			IconComponent = ArrowRightIcon
			break
		case "move-left":
			colorClass = "bg-yellow-600"
			IconComponent = ArrowLeftIcon
			break
		case "check":
			colorClass = "bg-cyan-600"
			IconComponent = CheckIcon
			break
		case "previous":
			colorClass = "bg-cyan-600"
			IconComponent = ChevronLeftIcon
			break
		case "next":
			colorClass = "bg-cyan-600"
			IconComponent = ChevronRightIcon
			break
		case "menu":
			colorClass = "bg-cyan-600"
			IconComponent = ThreeBarsIcon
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
