<script lang="ts">
	import type { Portfolio } from '$lib/types';
	import { formatCurrency, formatPercent } from '$lib/stores/mockData';

	interface Props {
		portfolio: Portfolio;
	}

	let { portfolio }: Props = $props();
</script>

<div
	class="rounded-xl border border-base-300 bg-base-200 p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-[0_0_20px_rgba(0,230,118,0.1)]"
>
	<div class="mb-4 flex items-center justify-between">
		<h2 class="text-lg font-semibold text-secondary">Portfolio Summary</h2>
		<span class="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
			Rank #{portfolio.leaderboardRank}
		</span>
	</div>

	<div class="mb-6">
		<p class="mb-1 text-sm text-secondary">Total Value</p>
		<p class="font-display text-4xl tracking-tight text-base-content">
			{formatCurrency(portfolio.totalValue)}
		</p>
	</div>

	<div class="grid grid-cols-2 gap-4">
		<div class="rounded-lg bg-base-300/50 p-3">
			<p class="mb-1 text-xs text-secondary">Today's P&L</p>
			<p class="text-xl font-bold {portfolio.todayPnL >= 0 ? 'text-success' : 'text-error'}">
				{formatCurrency(portfolio.todayPnL)}
			</p>
			<p class="text-sm {portfolio.todayPnL >= 0 ? 'text-success' : 'text-error'}">
				{formatPercent(portfolio.todayPnLPercent)}
			</p>
		</div>

		<div class="rounded-lg bg-base-300/50 p-3">
			<p class="mb-1 text-xs text-secondary">Points Earned</p>
			<p class="text-xl font-bold text-primary">
				{portfolio.pointsEarned.toLocaleString()}
			</p>
			<p class="text-sm text-secondary">This period</p>
		</div>
	</div>
</div>
