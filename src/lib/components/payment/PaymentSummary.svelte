<script lang="ts">
	import { formatPrice } from '$lib/utils/format';
	export let cartTotal: number;
	export let discount: number;
	export let packagingFee: number;
	export let finalAmount: number;
</script>

<div class="mb-3 rounded-lg border border-gray-200 p-3 lg:mb-4 lg:p-4">
	<p class="mb-2 text-sm font-semibold lg:text-base">Төлбөрийн дэлгэрэнгүй</p>

	<div class="flex justify-between text-sm">
		<span>Нийт дүн:</span>
		<span>{formatPrice(cartTotal)}</span>
	</div>

	<div class="flex justify-between text-sm">
		<span>Хямдрал:</span>
		<span>-{formatPrice(discount)}</span>
	</div>

	{#if packagingFee > 0}
		<div class="flex justify-between text-sm">
			<span>Савны төлбөр:</span>
			<span>{formatPrice(packagingFee)}</span>
		</div>
	{/if}

	<div class="mt-2 flex justify-between text-lg font-bold">
		<span>Төлөх дүн:</span>
		<span>{formatPrice(finalAmount)}</span>
	</div>
</div>
