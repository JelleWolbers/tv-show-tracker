<script>
	const { height, imageSrc, imageAlt, children } = $props()
</script>

<div class="relative flex w-full rounded border bg-neutral-700" style="height: {height}">
	<img src={imageSrc} alt={imageAlt} class="w-32 flex-none border-r object-cover" />
	{@render children?.()}
</div>
