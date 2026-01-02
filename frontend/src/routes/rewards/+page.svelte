<script lang="ts">
	import { formatCurrency } from '$lib/stores/mockData';

	// Mock rewards data
	const currentPeriodEarnings = 250;
	const totalClaimedEarnings = 1850;
	const lifetimeEarnings = 2100;

	const periodHistory = [
		{
			id: 'p3',
			name: 'Period 3',
			rank: 47,
			points: 12500,
			reward: 250,
			status: 'pending' as const
		},
		{
			id: 'p2',
			name: 'Period 2',
			rank: 38,
			points: 15200,
			reward: 350,
			status: 'claimed' as const
		},
		{ id: 'p1', name: 'Period 1', rank: 52, points: 9800, reward: 150, status: 'claimed' as const }
	];

	const transactionHistory = [
		{ id: 't1', type: 'claim', amount: 350, date: new Date('2025-12-15'), period: 'Period 2' },
		{ id: 't2', type: 'claim', amount: 150, date: new Date('2025-11-15'), period: 'Period 1' }
	];

	let claimingReward = $state(false);

	async function claimRewards() {
		claimingReward = true;
		// Simulate API call
		await new Promise((resolve) => setTimeout(resolve, 2000));
		claimingReward = false;
		// Would update state here
	}
</script>

<div class="mx-auto max-w-7xl px-4 py-6">
	<!-- Header -->
	<div class="mb-8">
		<h1 class="font-display text-4xl tracking-tight text-base-content md:text-5xl">
			Rewards & Earnings
		</h1>
		<p class="mt-2 text-secondary">Track your earnings and claim your rewards.</p>
	</div>

	<!-- Earnings Summary -->
	<div class="mb-8 grid gap-4 sm:grid-cols-3">
		<div class="rounded-xl border border-warning/30 bg-warning/5 p-6">
			<p class="mb-1 text-sm text-secondary">Pending (This Period)</p>
			<p class="font-display text-4xl text-warning">{formatCurrency(currentPeriodEarnings)}</p>
			<p class="mt-2 text-xs text-secondary">Claimable after period ends</p>
		</div>
		<div class="rounded-xl border border-success/30 bg-success/5 p-6">
			<p class="mb-1 text-sm text-secondary">Total Claimed</p>
			<p class="font-display text-4xl text-success">{formatCurrency(totalClaimedEarnings)}</p>
			<p class="mt-2 text-xs text-secondary">Successfully withdrawn</p>
		</div>
		<div class="rounded-xl border border-primary/30 bg-primary/5 p-6">
			<p class="mb-1 text-sm text-secondary">Lifetime Earnings</p>
			<p class="font-display text-4xl text-primary">{formatCurrency(lifetimeEarnings)}</p>
			<p class="mt-2 text-xs text-secondary">All time total</p>
		</div>
	</div>

	<div class="grid gap-6 lg:grid-cols-3">
		<!-- Period History -->
		<div class="lg:col-span-2">
			<h2 class="mb-4 font-display text-2xl text-base-content">Period History</h2>

			<div class="space-y-4">
				{#each periodHistory as period (period.id)}
					<div
						class="rounded-xl border border-base-300 bg-base-200 p-4 transition-all hover:border-base-200 hover:bg-base-300/50 md:p-6"
					>
						<div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
							<div class="flex-1">
								<div class="mb-2 flex items-center gap-3">
									<h3 class="font-display text-xl text-base-content">{period.name}</h3>
									{#if period.status === 'pending'}
										<span
											class="rounded-full bg-warning/20 px-3 py-1 text-xs font-medium text-warning"
										>
											Pending
										</span>
									{:else if period.status === 'claimed'}
										<span
											class="rounded-full bg-success/20 px-3 py-1 text-xs font-medium text-success"
										>
											Claimed
										</span>
									{:else}
										<span class="rounded-full bg-error/20 px-3 py-1 text-xs font-medium text-error">
											Expired
										</span>
									{/if}
								</div>
								<div class="flex flex-wrap gap-4 text-sm">
									<div>
										<span class="text-secondary">Final Rank:</span>
										<span class="ml-1 font-medium text-base-content">#{period.rank}</span>
									</div>
									<div>
										<span class="text-secondary">Points:</span>
										<span class="ml-1 font-mono font-medium text-primary"
											>{period.points.toLocaleString()}</span
										>
									</div>
								</div>
							</div>
							<div class="flex items-center gap-4">
								<div class="text-right">
									<p class="text-sm text-secondary">Reward</p>
									<p
										class="font-display text-2xl {period.status === 'claimed'
											? 'text-success'
											: 'text-warning'}"
									>
										{formatCurrency(period.reward)}
									</p>
								</div>
								{#if period.status === 'pending'}
									<button
										onclick={claimRewards}
										disabled={claimingReward}
										class="rounded-lg bg-primary px-6 py-3 font-bold text-primary-content transition-all hover:shadow-[0_0_20px_rgba(0,230,118,0.3)] disabled:cursor-not-allowed disabled:opacity-50"
									>
										{#if claimingReward}
											<span class="flex items-center gap-2">
												<svg class="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
													<circle
														class="opacity-25"
														cx="12"
														cy="12"
														r="10"
														stroke="currentColor"
														stroke-width="4"
													></circle>
													<path
														class="opacity-75"
														fill="currentColor"
														d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
													></path>
												</svg>
												Claiming...
											</span>
										{:else}
											Claim
										{/if}
									</button>
								{/if}
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<!-- Sidebar -->
		<div class="space-y-6">
			<!-- Quick Claim -->
			<div class="rounded-xl border border-primary/50 bg-primary/5 p-6">
				<h2 class="mb-4 font-display text-xl text-base-content">Quick Claim</h2>
				<p class="mb-4 text-sm text-secondary">You have unclaimed rewards from previous periods.</p>
				<div class="mb-4 rounded-lg bg-base-200 p-4">
					<p class="text-sm text-secondary">Unclaimed Amount</p>
					<p class="font-display text-3xl text-primary">{formatCurrency(currentPeriodEarnings)}</p>
				</div>
				<button
					onclick={claimRewards}
					disabled={claimingReward}
					class="w-full rounded-lg bg-primary py-3 font-bold text-primary-content transition-all hover:shadow-[0_0_20px_rgba(0,230,118,0.3)] disabled:cursor-not-allowed disabled:opacity-50"
				>
					Claim All Rewards
				</button>
			</div>

			<!-- Transaction History -->
			<div class="rounded-xl border border-base-300 bg-base-200 p-6">
				<h2 class="mb-4 font-display text-xl text-base-content">Recent Transactions</h2>

				{#if transactionHistory.length > 0}
					<div class="space-y-3">
						{#each transactionHistory as tx (tx.id)}
							<div
								class="flex items-center justify-between border-b border-base-300/50 pb-3 last:border-0 last:pb-0"
							>
								<div>
									<p class="font-medium text-base-content">{tx.period} Claim</p>
									<p class="text-xs text-secondary">
										{tx.date.toLocaleDateString('en-US', {
											month: 'short',
											day: 'numeric',
											year: 'numeric'
										})}
									</p>
								</div>
								<span class="font-mono font-bold text-success">+{formatCurrency(tx.amount)}</span>
							</div>
						{/each}
					</div>
				{:else}
					<p class="text-center text-sm text-secondary">No transactions yet</p>
				{/if}
			</div>

			<!-- How Rewards Work -->
			<div class="rounded-xl border border-base-300 bg-base-200 p-6">
				<h2 class="mb-4 font-display text-xl text-base-content">How Rewards Work</h2>
				<ul class="space-y-3 text-sm text-secondary">
					<li class="flex gap-2">
						<span class="text-primary">1.</span>
						Earn points by holding shares of profitable traders
					</li>
					<li class="flex gap-2">
						<span class="text-primary">2.</span>
						Compete for leaderboard rankings each period
					</li>
					<li class="flex gap-2">
						<span class="text-primary">3.</span>
						Claim rewards based on your final rank
					</li>
					<li class="flex gap-2">
						<span class="text-primary">4.</span>
						Rewards are claimable within 30 days
					</li>
				</ul>
			</div>
		</div>
	</div>
</div>
