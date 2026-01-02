<script lang="ts">
	import type { Trader } from '$lib/types';
	import { formatCurrency, formatPercent } from '$lib/stores/mockData';
	import Sparkline from './Sparkline.svelte';

	interface Props {
		trader: Trader;
		sharesOwned?: number;
		pointsGenerating?: number;
		showBuyButton?: boolean;
		compact?: boolean;
	}

	let {
		trader,
		sharesOwned,
		pointsGenerating,
		showBuyButton = false,
		compact = false
	}: Props = $props();
</script>

<a
	href="/trader/{trader.id}"
	class="group block rounded-xl border border-base-300 bg-base-200 p-4 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,230,118,0.15)] {compact
		? 'min-w-[200px]'
		: ''}"
>
	<!-- Header -->
	<div class="mb-3 flex items-center gap-3">
		<!-- Avatar with halftone effect -->
		<div class="relative h-12 w-12 overflow-hidden rounded-full bg-base-300">
			<div
				class="absolute inset-0 flex items-center justify-center font-display text-xl text-primary"
			>
				{trader.name.charAt(0)}
			</div>
			<!-- Halftone overlay -->
			<div
				class="absolute inset-0 bg-[radial-gradient(circle,transparent_1px,rgba(0,0,0,0.3)_1px)] bg-[length:3px_3px] opacity-50"
			></div>
		</div>

		<div class="min-w-0 flex-1">
			<div class="flex items-center gap-1">
				<h3 class="truncate font-display text-lg text-base-content group-hover:text-primary">
					{trader.name}
				</h3>
				{#if trader.verified}
					<svg class="h-4 w-4 flex-shrink-0 text-primary" fill="currentColor" viewBox="0 0 20 20">
						<path
							fill-rule="evenodd"
							d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
							clip-rule="evenodd"
						/>
					</svg>
				{/if}
			</div>
			<p class="truncate text-sm text-secondary">{trader.handle}</p>
		</div>
	</div>

	<!-- Stats -->
	{#if !compact}
		<div class="mb-3 grid grid-cols-3 gap-2 text-center">
			<div>
				<p class="text-xs text-secondary">7D P&L</p>
				<p
					class="font-mono text-sm font-semibold {trader.stats.weeklyPnL >= 0
						? 'text-success'
						: 'text-error'}"
				>
					{formatCurrency(trader.stats.weeklyPnL, true)}
				</p>
			</div>
			<div>
				<p class="text-xs text-secondary">Win Rate</p>
				<p class="font-mono text-sm font-semibold text-base-content">{trader.stats.winRate}%</p>
			</div>
			<div>
				<p class="text-xs text-secondary">Volume</p>
				<p class="font-mono text-sm font-semibold text-base-content">
					{formatCurrency(trader.stats.totalVolume, true)}
				</p>
			</div>
		</div>
	{/if}

	<!-- Sparkline -->
	<div class="mb-3 h-10">
		<Sparkline data={trader.sparkline} positive={trader.stats.weeklyPnL >= 0} />
	</div>

	<!-- Share Price -->
	<div class="flex items-center justify-between border-t border-base-300 pt-3">
		<div>
			<p class="text-xs text-secondary">Share Price</p>
			<div class="flex items-baseline gap-2">
				<span class="font-mono text-lg font-bold text-base-content"
					>{formatCurrency(trader.share.price)}</span
				>
				<span class="text-sm {trader.share.priceChange24h >= 0 ? 'text-success' : 'text-error'}">
					{formatPercent(trader.share.priceChange24h)}
				</span>
			</div>
		</div>

		{#if sharesOwned !== undefined}
			<div class="text-right">
				<p class="text-xs text-secondary">Owned</p>
				<p class="font-mono text-lg font-bold text-primary">{sharesOwned}</p>
			</div>
		{/if}

		{#if showBuyButton}
			<button
				class="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-content transition-all hover:shadow-[0_0_15px_rgba(0,230,118,0.3)]"
				onclick={(e) => {
					e.preventDefault();
					e.stopPropagation();
				}}
			>
				Buy Shares
			</button>
		{/if}
	</div>

	{#if pointsGenerating !== undefined && pointsGenerating > 0}
		<div class="mt-2 flex items-center justify-center gap-1 rounded-lg bg-primary/10 py-1">
			<span class="h-2 w-2 animate-pulse rounded-full bg-primary"></span>
			<span class="text-xs font-medium text-primary">+{pointsGenerating} pts/hr</span>
		</div>
	{/if}
</a>
