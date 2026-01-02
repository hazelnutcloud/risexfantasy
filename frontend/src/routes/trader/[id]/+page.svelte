<script lang="ts">
	import { page } from '$app/state';
	import { mockTraders, mockTrades, formatCurrency, formatPercent } from '$lib/stores/mockData';
	import Sparkline from '$lib/components/Sparkline.svelte';

	const traderId = $derived(page.params.id);
	const trader = $derived(mockTraders.find((t) => t.id === traderId));
	const traderTrades = $derived(mockTrades.filter((t) => t.traderId === traderId));

	let shareAmount = $state(1);
	let activeTimeframe = $state('7D');
	const timeframes = ['24H', '7D', '30D', 'ALL'];

	// Mock P&L data for chart
	const pnlData = $derived.by(() => {
		// Generate more detailed mock data based on sparkline
		const baseData = trader?.sparkline || [];
		const expanded: number[] = [];
		for (let i = 0; i < baseData.length; i++) {
			expanded.push(baseData[i]);
			if (i < baseData.length - 1) {
				// Add interpolated points
				const diff = baseData[i + 1] - baseData[i];
				expanded.push(baseData[i] + diff * 0.33);
				expanded.push(baseData[i] + diff * 0.66);
			}
		}
		return expanded;
	});

	const estimatedCost = $derived(shareAmount * (trader?.share.price || 0));
</script>

{#if trader}
	<div class="mx-auto max-w-7xl px-4 py-6">
		<!-- Hero Section -->
		<div class="mb-8 rounded-xl border border-base-300 bg-base-200 p-6 md:p-8">
			<!-- ASCII Background -->
			<div class="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.03]">
				<pre class="font-mono text-[8px] leading-none whitespace-pre text-primary">
{`@@##%%SS;;::??++**@@##%%SS;;::??++**
##%%SS;;::??++**@@##%%SS;;::??++**@@
%%SS;;::??++**@@##%%SS;;::??++**@@##
SS;;::??++**@@##%%SS;;::??++**@@##%%`}
				</pre>
			</div>

			<div class="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
				<!-- Trader Info -->
				<div class="flex items-start gap-4">
					<div class="relative h-20 w-20 overflow-hidden rounded-xl bg-base-300 md:h-24 md:w-24">
						<div
							class="absolute inset-0 flex items-center justify-center font-display text-4xl text-primary"
						>
							{trader.name.charAt(0)}
						</div>
						<div
							class="absolute inset-0 bg-[radial-gradient(circle,transparent_1px,rgba(0,0,0,0.3)_1px)] bg-[length:3px_3px] opacity-50"
						></div>
					</div>

					<div>
						<div class="mb-1 flex items-center gap-2">
							<h1 class="font-display text-3xl text-base-content md:text-4xl">{trader.name}</h1>
							{#if trader.verified}
								<svg class="h-6 w-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
									<path
										fill-rule="evenodd"
										d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
										clip-rule="evenodd"
									/>
								</svg>
							{/if}
						</div>
						<p class="mb-2 text-secondary">{trader.handle}</p>
						<div class="flex flex-wrap gap-2">
							<span
								class="rounded-full bg-base-300 px-3 py-1 text-xs font-medium text-base-content"
							>
								{trader.tradingStyle.toUpperCase()}
							</span>
							{#each trader.assetFocus as asset}
								<span class="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
									{asset}
								</span>
							{/each}
						</div>
					</div>
				</div>

				<!-- Key Stats -->
				<div class="grid grid-cols-2 gap-4 md:grid-cols-4">
					<div class="rounded-lg bg-base-300/50 p-3 text-center">
						<p class="text-xs text-secondary">Total P&L</p>
						<p class="font-display text-xl text-success">
							{formatCurrency(trader.stats.totalPnL, true)}
						</p>
					</div>
					<div class="rounded-lg bg-base-300/50 p-3 text-center">
						<p class="text-xs text-secondary">Win Rate</p>
						<p class="font-display text-xl text-base-content">{trader.stats.winRate}%</p>
					</div>
					<div class="rounded-lg bg-base-300/50 p-3 text-center">
						<p class="text-xs text-secondary">Avg Duration</p>
						<p class="font-display text-xl text-base-content">{trader.stats.avgTradeDuration}</p>
					</div>
					<div class="rounded-lg bg-base-300/50 p-3 text-center">
						<p class="text-xs text-secondary">Sharpe Ratio</p>
						<p class="font-display text-xl text-base-content">{trader.stats.sharpeRatio}</p>
					</div>
				</div>
			</div>
		</div>

		<div class="grid gap-6 lg:grid-cols-3">
			<!-- Left Column - Chart & Trade History -->
			<div class="space-y-6 lg:col-span-2">
				<!-- P&L Chart -->
				<div class="rounded-xl border border-base-300 bg-base-200 p-4 md:p-6">
					<div class="mb-4 flex items-center justify-between">
						<h2 class="font-display text-xl text-base-content">Performance Chart</h2>
						<div class="flex gap-1">
							{#each timeframes as tf}
								<button
									onclick={() => (activeTimeframe = tf)}
									class="rounded-lg px-3 py-1.5 text-sm font-medium transition-all
										{activeTimeframe === tf
										? 'bg-primary text-primary-content'
										: 'bg-base-300/50 text-secondary hover:bg-base-300'}"
								>
									{tf}
								</button>
							{/each}
						</div>
					</div>

					<div class="h-64 md:h-80">
						<Sparkline data={pnlData} positive={trader.stats.weeklyPnL >= 0} height={320} />
					</div>

					<div class="mt-4 flex items-center justify-center gap-4 text-sm">
						<div class="flex items-center gap-2">
							<span class="h-3 w-3 rounded-full bg-success"></span>
							<span class="text-secondary">Winning Trades</span>
						</div>
						<div class="flex items-center gap-2">
							<span class="h-3 w-3 rounded-full bg-error"></span>
							<span class="text-secondary">Losing Trades</span>
						</div>
					</div>
				</div>

				<!-- Trade History -->
				<div class="rounded-xl border border-base-300 bg-base-200 p-4 md:p-6">
					<h2 class="mb-4 font-display text-xl text-base-content">Recent Trades</h2>

					<div class="overflow-x-auto">
						<table class="w-full">
							<thead>
								<tr class="border-b border-base-300">
									<th
										class="pb-3 text-left text-xs font-semibold tracking-wider text-secondary uppercase"
										>Asset</th
									>
									<th
										class="pb-3 text-left text-xs font-semibold tracking-wider text-secondary uppercase"
										>Type</th
									>
									<th
										class="pb-3 text-right text-xs font-semibold tracking-wider text-secondary uppercase"
										>Entry</th
									>
									<th
										class="pb-3 text-right text-xs font-semibold tracking-wider text-secondary uppercase"
										>Exit</th
									>
									<th
										class="pb-3 text-right text-xs font-semibold tracking-wider text-secondary uppercase"
										>P&L</th
									>
									<th
										class="pb-3 text-right text-xs font-semibold tracking-wider text-secondary uppercase"
										>Duration</th
									>
								</tr>
							</thead>
							<tbody>
								{#each traderTrades as trade (trade.id)}
									<tr class="border-b border-base-300/50">
										<td class="py-3 font-mono text-sm text-base-content">{trade.asset}</td>
										<td class="py-3">
											<span
												class="rounded px-2 py-0.5 text-xs font-medium {trade.type === 'long'
													? 'bg-success/20 text-success'
													: 'bg-error/20 text-error'}"
											>
												{trade.type.toUpperCase()}
											</span>
										</td>
										<td class="py-3 text-right font-mono text-sm text-secondary"
											>${trade.entryPrice.toLocaleString()}</td
										>
										<td class="py-3 text-right font-mono text-sm text-secondary"
											>{trade.exitPrice ? `$${trade.exitPrice.toLocaleString()}` : '-'}</td
										>
										<td
											class="py-3 text-right font-mono text-sm font-semibold {trade.pnl >= 0
												? 'text-success'
												: 'text-error'}"
										>
											{formatPercent(trade.pnlPercent)}
										</td>
										<td class="py-3 text-right font-mono text-sm text-secondary"
											>{trade.duration}</td
										>
									</tr>
								{:else}
									<tr>
										<td colspan="6" class="py-8 text-center text-secondary"
											>No trades recorded yet</td
										>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</div>
			</div>

			<!-- Right Column - Share Ownership -->
			<div class="space-y-6">
				<!-- Share Price Card -->
				<div class="rounded-xl border border-base-300 bg-base-200 p-4 md:p-6">
					<h2 class="mb-4 font-display text-xl text-base-content">Share Ownership</h2>

					<div class="mb-4">
						<p class="text-sm text-secondary">Current Price</p>
						<div class="flex items-baseline gap-2">
							<span class="font-display text-4xl text-base-content"
								>{formatCurrency(trader.share.price)}</span
							>
							<span
								class="text-lg {trader.share.priceChange24h >= 0 ? 'text-success' : 'text-error'}"
							>
								{formatPercent(trader.share.priceChange24h)}
							</span>
						</div>
					</div>

					<div class="mb-6 grid grid-cols-2 gap-4">
						<div>
							<p class="text-xs text-secondary">Total Supply</p>
							<p class="font-mono text-lg text-base-content">
								{trader.share.totalSupply.toLocaleString()}
							</p>
						</div>
						<div>
							<p class="text-xs text-secondary">Your Shares</p>
							<p class="font-mono text-lg text-primary">0</p>
						</div>
					</div>

					<!-- Mini sparkline -->
					<div class="mb-6 h-16">
						<Sparkline
							data={trader.sparkline}
							positive={trader.share.priceChange24h >= 0}
							height={64}
						/>
					</div>

					<!-- Buy/Sell Interface -->
					<div class="rounded-lg border border-base-300 bg-base-100 p-4">
						<div class="mb-4">
							<label class="mb-2 block text-sm text-secondary" for="share-amount"
								>Number of Shares</label
							>
							<input
								id="share-amount"
								type="number"
								bind:value={shareAmount}
								min="1"
								class="w-full rounded-lg border border-base-300 bg-base-200 px-4 py-2 font-mono text-base-content focus:border-primary focus:outline-none"
							/>
						</div>

						<div class="mb-4 flex items-center justify-between text-sm">
							<span class="text-secondary">Estimated Cost</span>
							<span class="font-mono font-semibold text-base-content"
								>{formatCurrency(estimatedCost)}</span
							>
						</div>

						<div class="flex gap-2">
							<button
								class="flex-1 rounded-lg bg-primary py-3 font-bold text-primary-content transition-all hover:shadow-[0_0_20px_rgba(0,230,118,0.3)]"
							>
								Buy Shares
							</button>
							<button
								class="flex-1 rounded-lg border border-base-300 bg-base-300/50 py-3 font-bold text-base-content transition-all hover:bg-base-300"
							>
								Sell Shares
							</button>
						</div>
					</div>
				</div>

				<!-- Points Calculator -->
				<div class="rounded-xl border border-base-300 bg-base-200 p-4 md:p-6">
					<h2 class="mb-4 font-display text-xl text-base-content">Points Calculator</h2>
					<p class="mb-4 text-sm text-secondary">
						Estimate your points earnings based on ownership percentage.
					</p>

					<div class="rounded-lg bg-primary/10 p-4">
						<p class="text-sm text-secondary">
							If you own {shareAmount} shares ({(
								(shareAmount / trader.share.totalSupply) *
								100
							).toFixed(2)}%)
						</p>
						<p class="text-sm text-secondary">Per $1,000 P&L, you earn:</p>
						<p class="font-display text-2xl text-primary">
							+{Math.round((shareAmount / trader.share.totalSupply) * 1000)} pts
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
{:else}
	<div class="flex min-h-[60vh] flex-col items-center justify-center">
		<p class="text-2xl font-medium text-base-content">Trader not found</p>
		<a href="/marketplace" class="mt-4 text-primary hover:underline">Back to Marketplace</a>
	</div>
{/if}
