<script lang="ts">
	import TraderCard from '$lib/components/TraderCard.svelte';
	import { mockTraders } from '$lib/stores/mockData';
	import type { Trader } from '$lib/types';

	// Filter state
	let searchQuery = $state('');
	let selectedStyle = $state<string>('all');
	let selectedAsset = $state<string>('all');
	let sortBy = $state<string>('volume');

	const tradingStyles = ['all', 'scalper', 'swing', 'position'];
	const assetFocuses = ['all', 'BTC', 'ETH', 'Alts'];

	// Filtered and sorted traders
	const filteredTraders = $derived.by(() => {
		let result = [...mockTraders];

		// Search filter
		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			result = result.filter(
				(t) => t.name.toLowerCase().includes(query) || t.handle.toLowerCase().includes(query)
			);
		}

		// Style filter
		if (selectedStyle !== 'all') {
			result = result.filter((t) => t.tradingStyle === selectedStyle);
		}

		// Asset filter
		if (selectedAsset !== 'all') {
			result = result.filter((t) => t.assetFocus.includes(selectedAsset as 'BTC' | 'ETH' | 'Alts'));
		}

		// Sort
		switch (sortBy) {
			case 'volume':
				result.sort((a, b) => b.stats.totalVolume - a.stats.totalVolume);
				break;
			case 'pnl':
				result.sort((a, b) => b.stats.totalPnL - a.stats.totalPnL);
				break;
			case 'winRate':
				result.sort((a, b) => b.stats.winRate - a.stats.winRate);
				break;
			case 'price':
				result.sort((a, b) => b.share.price - a.share.price);
				break;
			case 'change':
				result.sort((a, b) => b.share.priceChange24h - a.share.priceChange24h);
				break;
		}

		return result;
	});

	// Trending traders (most price change)
	const trendingTraders = $derived(
		[...mockTraders].sort((a, b) => b.share.priceChange24h - a.share.priceChange24h).slice(0, 3)
	);
</script>

<div class="mx-auto max-w-7xl px-4 py-6">
	<!-- Header -->
	<div class="mb-8">
		<h1 class="font-display text-4xl tracking-tight text-base-content md:text-5xl">Marketplace</h1>
		<p class="mt-2 text-secondary">Discover and invest in the best traders on the exchange.</p>
	</div>

	<!-- Trending Section -->
	<div class="mb-8">
		<div class="mb-4 flex items-center gap-2">
			<span class="text-lg">🔥</span>
			<h2 class="font-display text-xl text-base-content">Trending Now</h2>
		</div>
		<div class="grid gap-4 md:grid-cols-3">
			{#each trendingTraders as trader (trader.id)}
				<TraderCard {trader} showBuyButton />
			{/each}
		</div>
	</div>

	<!-- Filters -->
	<div class="mb-6 rounded-xl border border-base-300 bg-base-200 p-4">
		<div class="flex flex-col gap-4 md:flex-row md:items-center">
			<!-- Search -->
			<div class="flex-1">
				<div class="relative">
					<svg
						class="absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-secondary"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
						/>
					</svg>
					<input
						type="text"
						bind:value={searchQuery}
						placeholder="Search traders..."
						class="w-full rounded-lg border border-base-300 bg-base-100 py-2 pr-4 pl-10 font-mono text-sm text-base-content placeholder-secondary focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
					/>
				</div>
			</div>

			<!-- Trading Style -->
			<div class="flex items-center gap-2">
				<span class="text-sm text-secondary">Style:</span>
				<div class="flex gap-1">
					{#each tradingStyles as style}
						<button
							onclick={() => (selectedStyle = style)}
							class="rounded-lg px-3 py-1.5 text-sm font-medium transition-all
								{selectedStyle === style
								? 'bg-primary text-primary-content'
								: 'bg-base-300/50 text-secondary hover:bg-base-300'}"
						>
							{style === 'all' ? 'All' : style.charAt(0).toUpperCase() + style.slice(1)}
						</button>
					{/each}
				</div>
			</div>

			<!-- Asset Focus -->
			<div class="flex items-center gap-2">
				<span class="text-sm text-secondary">Asset:</span>
				<div class="flex gap-1">
					{#each assetFocuses as asset}
						<button
							onclick={() => (selectedAsset = asset)}
							class="rounded-lg px-3 py-1.5 text-sm font-medium transition-all
								{selectedAsset === asset
								? 'bg-primary text-primary-content'
								: 'bg-base-300/50 text-secondary hover:bg-base-300'}"
						>
							{asset === 'all' ? 'All' : asset}
						</button>
					{/each}
				</div>
			</div>

			<!-- Sort -->
			<div class="flex items-center gap-2">
				<span class="text-sm text-secondary">Sort:</span>
				<select
					bind:value={sortBy}
					class="rounded-lg border border-base-300 bg-base-100 px-3 py-1.5 font-mono text-sm text-base-content focus:border-primary focus:outline-none"
				>
					<option value="volume">Volume</option>
					<option value="pnl">Total P&L</option>
					<option value="winRate">Win Rate</option>
					<option value="price">Share Price</option>
					<option value="change">24h Change</option>
				</select>
			</div>
		</div>
	</div>

	<!-- Results -->
	<div class="mb-4 flex items-center justify-between">
		<p class="text-sm text-secondary">
			Showing <span class="font-semibold text-base-content">{filteredTraders.length}</span> traders
		</p>
	</div>

	<!-- Trader Grid -->
	{#if filteredTraders.length > 0}
		<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			{#each filteredTraders as trader (trader.id)}
				<TraderCard {trader} showBuyButton />
			{/each}
		</div>
	{:else}
		<div
			class="flex flex-col items-center justify-center rounded-xl border border-base-300 bg-base-200 py-16"
		>
			<svg
				class="mb-4 h-16 w-16 text-secondary"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="1"
					d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
				/>
			</svg>
			<p class="text-lg font-medium text-base-content">No traders found</p>
			<p class="text-sm text-secondary">Try adjusting your filters</p>
		</div>
	{/if}
</div>
