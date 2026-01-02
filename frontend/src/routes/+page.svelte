<script lang="ts">
	import PortfolioCard from '$lib/components/PortfolioCard.svelte';
	import TraderCard from '$lib/components/TraderCard.svelte';
	import LiveTicker from '$lib/components/LiveTicker.svelte';
	import CountdownTimer from '$lib/components/CountdownTimer.svelte';
	import { mockPortfolio, mockRoster, mockLeaderboard, mockTrades } from '$lib/stores/mockData';

	// Period ends in 3 days
	const periodEndDate = new Date(Date.now() + 1000 * 60 * 60 * 24 * 3);

	// Active roster traders
	const activeRoster = $derived(mockRoster.filter((slot) => slot.trader));
</script>

<div class="mx-auto max-w-7xl px-4 py-6">
	<!-- ASCII Background Pattern -->
	<div class="pointer-events-none fixed inset-0 overflow-hidden opacity-[0.02]">
		<pre class="font-mono text-xs leading-tight whitespace-pre text-primary">
{`..@@##%%SS;;::??++**..@@##%%SS;;::??++**..@@##%%SS;;::??++**..
##%%SS;;::??++**..@@##%%SS;;::??++**..@@##%%SS;;::??++**..@@##
%%SS;;::??++**..@@##%%SS;;::??++**..@@##%%SS;;::??++**..@@##%%
SS;;::??++**..@@##%%SS;;::??++**..@@##%%SS;;::??++**..@@##%%SS
;;::??++**..@@##%%SS;;::??++**..@@##%%SS;;::??++**..@@##%%SS;;
::??++**..@@##%%SS;;::??++**..@@##%%SS;;::??++**..@@##%%SS;;::
??++**..@@##%%SS;;::??++**..@@##%%SS;;::??++**..@@##%%SS;;::??
++**..@@##%%SS;;::??++**..@@##%%SS;;::??++**..@@##%%SS;;::??++
**..@@##%%SS;;::??++**..@@##%%SS;;::??++**..@@##%%SS;;::??++**`}
		</pre>
	</div>

	<!-- Header -->
	<div class="mb-8">
		<h1 class="font-display text-4xl tracking-tight text-base-content md:text-5xl">Dashboard</h1>
		<p class="mt-2 text-secondary">Track your portfolio, roster, and earnings in real-time.</p>
	</div>

	<!-- Live Ticker -->
	<div class="mb-6">
		<LiveTicker trades={mockTrades} />
	</div>

	<!-- Main Grid -->
	<div class="grid gap-6 lg:grid-cols-3">
		<!-- Left Column - Portfolio & Timer -->
		<div class="space-y-6">
			<PortfolioCard portfolio={mockPortfolio} />
			<CountdownTimer targetDate={periodEndDate} label="Rewards Distribution In" />
		</div>

		<!-- Right Column - Active Roster -->
		<div class="lg:col-span-2">
			<div class="mb-4 flex items-center justify-between">
				<h2 class="font-display text-2xl text-base-content">Active Roster</h2>
				<a href="/roster" class="text-sm text-primary hover:underline"> Manage Roster &rarr; </a>
			</div>

			<!-- Roster Cards -->
			<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
				{#each activeRoster as slot (slot.id)}
					{#if slot.trader}
						<TraderCard
							trader={slot.trader}
							sharesOwned={slot.sharesOwned}
							pointsGenerating={slot.pointsGenerating}
							compact
						/>
					{/if}
				{/each}

				<!-- Empty slot -->
				<a
					href="/marketplace"
					class="flex min-h-[200px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-base-300 bg-base-200/30 p-4 transition-all hover:border-primary/50 hover:bg-base-200"
				>
					<div
						class="mb-2 flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-secondary"
					>
						<svg
							class="h-6 w-6 text-secondary"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 4v16m8-8H4"
							/>
						</svg>
					</div>
					<p class="text-sm font-medium text-secondary">Add Trader</p>
					<p class="text-xs text-secondary/70">Fill your roster</p>
				</a>
			</div>
		</div>
	</div>

	<!-- Leaderboard Section -->
	<div class="mt-8">
		<div class="mb-4 flex items-center justify-between">
			<h2 class="font-display text-2xl text-base-content">Top Players</h2>
			<a href="/leaderboard" class="text-sm text-primary hover:underline">
				View Full Leaderboard &rarr;
			</a>
		</div>

		<div class="overflow-hidden rounded-xl border border-base-300 bg-base-200">
			<table class="w-full">
				<thead>
					<tr class="border-b border-base-300 bg-base-300/50">
						<th
							class="px-4 py-3 text-left text-xs font-semibold tracking-wider text-secondary uppercase"
							>Rank</th
						>
						<th
							class="px-4 py-3 text-left text-xs font-semibold tracking-wider text-secondary uppercase"
							>Player</th
						>
						<th
							class="hidden px-4 py-3 text-right text-xs font-semibold tracking-wider text-secondary uppercase sm:table-cell"
							>Total Points</th
						>
						<th
							class="hidden px-4 py-3 text-right text-xs font-semibold tracking-wider text-secondary uppercase md:table-cell"
							>Roster Value</th
						>
						<th
							class="px-4 py-3 text-right text-xs font-semibold tracking-wider text-secondary uppercase"
							>24h Change</th
						>
					</tr>
				</thead>
				<tbody>
					{#each mockLeaderboard as entry (entry.userId)}
						<tr class="border-b border-base-300/50 transition-colors hover:bg-base-300/30">
							<td class="px-4 py-3">
								<div class="flex items-center gap-2">
									<span
										class="font-display text-lg {entry.rank <= 3
											? 'text-primary'
											: 'text-base-content'}"
									>
										#{entry.rank}
									</span>
									{#if entry.rank < entry.previousRank}
										<span class="text-success">&#8593;</span>
									{:else if entry.rank > entry.previousRank}
										<span class="text-error">&#8595;</span>
									{:else}
										<span class="text-secondary">-</span>
									{/if}
								</div>
							</td>
							<td class="px-4 py-3">
								<div class="flex items-center gap-3">
									<div
										class="flex h-8 w-8 items-center justify-center rounded-full bg-base-300 font-display text-sm text-primary"
									>
										{entry.username.charAt(0)}
									</div>
									<span class="font-medium text-base-content">{entry.username}</span>
								</div>
							</td>
							<td class="hidden px-4 py-3 text-right sm:table-cell">
								<span class="font-mono font-bold text-primary"
									>{entry.totalPoints.toLocaleString()}</span
								>
							</td>
							<td class="hidden px-4 py-3 text-right font-mono text-secondary md:table-cell">
								${entry.rosterValue.toLocaleString()}
							</td>
							<td class="px-4 py-3 text-right">
								<span class="font-mono {entry.change24h >= 0 ? 'text-success' : 'text-error'}">
									{entry.change24h >= 0 ? '+' : ''}{entry.change24h.toLocaleString()}
								</span>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>

	<!-- Quick Stats -->
	<div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		<div class="rounded-xl border border-base-300 bg-base-200 p-4">
			<p class="text-sm text-secondary">Total Traders</p>
			<p class="font-display text-3xl text-primary">247</p>
		</div>
		<div class="rounded-xl border border-base-300 bg-base-200 p-4">
			<p class="text-sm text-secondary">Total Volume (24h)</p>
			<p class="font-display text-3xl text-base-content">$2.4M</p>
		</div>
		<div class="rounded-xl border border-base-300 bg-base-200 p-4">
			<p class="text-sm text-secondary">Active Players</p>
			<p class="font-display text-3xl text-base-content">1,847</p>
		</div>
		<div class="rounded-xl border border-base-300 bg-base-200 p-4">
			<p class="text-sm text-secondary">Prize Pool</p>
			<p class="font-display text-3xl text-primary">$50,000</p>
		</div>
	</div>
</div>
