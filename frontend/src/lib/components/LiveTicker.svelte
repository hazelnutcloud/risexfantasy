<script lang="ts">
	import type { Trade } from '$lib/types';
	import { formatCurrency, formatPercent } from '$lib/stores/mockData';

	interface Props {
		trades: Trade[];
	}

	let { trades }: Props = $props();

	// Duplicate trades for seamless loop
	const displayTrades = $derived([...trades, ...trades]);
</script>

<div class="relative overflow-hidden rounded-lg border border-base-300 bg-base-200/50">
	<div class="flex items-center gap-2 border-b border-base-300 bg-base-300/50 px-3 py-2">
		<span class="relative flex h-2 w-2">
			<span
				class="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"
			></span>
			<span class="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
		</span>
		<span class="text-xs font-semibold tracking-wider text-primary uppercase">Live Trades</span>
	</div>

	<div class="relative h-10 overflow-hidden">
		<div class="animate-ticker absolute flex items-center gap-8 py-2 whitespace-nowrap">
			{#each displayTrades as trade (trade.id + Math.random())}
				<div class="flex items-center gap-2 text-sm">
					<span class="font-semibold text-primary">[{trade.traderName}]</span>
					<span class={trade.type === 'long' ? 'text-success' : 'text-error'}>
						{trade.type === 'long' ? 'Long' : 'Short'}
					</span>
					<span class="text-base-content">{trade.asset}</span>
					<span class={trade.pnl >= 0 ? 'text-success' : 'text-error'}>
						{formatPercent(trade.pnlPercent)} ({formatCurrency(trade.pnl)})
					</span>
					{#if trade.status === 'open'}
						<span class="rounded-full bg-warning/20 px-2 py-0.5 text-xs text-warning">OPEN</span>
					{/if}
				</div>
				<span class="text-secondary">|</span>
			{/each}
		</div>
	</div>
</div>

<style>
	@keyframes ticker {
		0% {
			transform: translateX(0);
		}
		100% {
			transform: translateX(-50%);
		}
	}

	.animate-ticker {
		animation: ticker 30s linear infinite;
	}

	.animate-ticker:hover {
		animation-play-state: paused;
	}
</style>
