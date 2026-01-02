<script lang="ts">
	import { mockLeaderboard, formatCurrency } from '$lib/stores/mockData';

	let activeTab = $state<'current' | 'allTime' | 'previous'>('current');

	// Extended leaderboard data
	const extendedLeaderboard = $derived.by(() => {
		const base = [...mockLeaderboard];
		// Add more entries
		for (let i = 6; i <= 25; i++) {
			base.push({
				rank: i,
				previousRank: i + Math.floor(Math.random() * 3) - 1,
				userId: `u${i}`,
				username: `Player${i}`,
				totalPoints: Math.floor(45000 - i * 1500 + Math.random() * 500),
				rosterValue: Math.floor(40000 - i * 1200 + Math.random() * 1000),
				change24h: Math.floor(Math.random() * 2000 - 500)
			});
		}
		return base;
	});

	// Current user rank (mocked)
	const userRank = 47;
	const userEntry = {
		rank: userRank,
		previousRank: 52,
		userId: 'current',
		username: 'You',
		totalPoints: 12500,
		rosterValue: 15420,
		change24h: 1250
	};

	// Prize pool breakdown
	const prizes = [
		{ rank: '1st', prize: '$15,000', color: 'text-yellow-400' },
		{ rank: '2nd', prize: '$8,000', color: 'text-gray-300' },
		{ rank: '3rd', prize: '$5,000', color: 'text-amber-600' },
		{ rank: 'Top 10', prize: '$2,000', color: 'text-primary' },
		{ rank: 'Top 25', prize: '$500', color: 'text-primary' },
		{ rank: 'Top 100', prize: '$100', color: 'text-primary' }
	];
</script>

<div class="mx-auto max-w-7xl px-4 py-6">
	<!-- Header -->
	<div class="mb-8">
		<h1 class="font-display text-4xl tracking-tight text-base-content md:text-5xl">Leaderboard</h1>
		<p class="mt-2 text-secondary">Compete with the best players for glory and rewards.</p>
	</div>

	<div class="grid gap-6 lg:grid-cols-3">
		<!-- Main Leaderboard -->
		<div class="lg:col-span-2">
			<!-- Tabs -->
			<div class="mb-4 flex gap-2">
				<button
					onclick={() => (activeTab = 'current')}
					class="rounded-lg px-4 py-2 font-medium transition-all {activeTab === 'current'
						? 'bg-primary text-primary-content'
						: 'bg-base-200 text-secondary hover:bg-base-300'}"
				>
					This Period
				</button>
				<button
					onclick={() => (activeTab = 'allTime')}
					class="rounded-lg px-4 py-2 font-medium transition-all {activeTab === 'allTime'
						? 'bg-primary text-primary-content'
						: 'bg-base-200 text-secondary hover:bg-base-300'}"
				>
					All Time
				</button>
				<button
					onclick={() => (activeTab = 'previous')}
					class="rounded-lg px-4 py-2 font-medium transition-all {activeTab === 'previous'
						? 'bg-primary text-primary-content'
						: 'bg-base-200 text-secondary hover:bg-base-300'}"
				>
					Last Period
				</button>
			</div>

			<!-- Top 3 Podium -->
			<div class="mb-6 grid gap-4 md:grid-cols-3">
				{#each extendedLeaderboard.slice(0, 3) as entry, i (entry.userId)}
					<div
						class="relative overflow-hidden rounded-xl border bg-base-200 p-4 text-center transition-all hover:shadow-[0_0_20px_rgba(0,230,118,0.1)]
							{i === 0
							? 'border-yellow-400/50 md:order-2'
							: i === 1
								? 'border-gray-300/50 md:order-1'
								: 'border-amber-600/50 md:order-3'}"
					>
						<!-- Rank Badge -->
						<div
							class="absolute -top-4 -right-4 flex h-16 w-16 items-center justify-center rounded-full
								{i === 0 ? 'bg-yellow-400' : i === 1 ? 'bg-gray-300' : 'bg-amber-600'}"
						>
							<span class="font-display text-2xl text-base-200">#{entry.rank}</span>
						</div>

						<div class="mb-3 flex justify-center">
							<div
								class="flex h-16 w-16 items-center justify-center rounded-full bg-base-300 font-display text-2xl text-primary"
							>
								{entry.username.charAt(0)}
							</div>
						</div>

						<h3 class="mb-1 font-display text-xl text-base-content">{entry.username}</h3>
						<p class="mb-2 font-mono text-2xl font-bold text-primary">
							{entry.totalPoints.toLocaleString()} pts
						</p>
						<p class="text-sm text-secondary">
							Roster: {formatCurrency(entry.rosterValue)}
						</p>
					</div>
				{/each}
			</div>

			<!-- Leaderboard Table -->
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
								>Points</th
							>
							<th
								class="hidden px-4 py-3 text-right text-xs font-semibold tracking-wider text-secondary uppercase md:table-cell"
								>Roster Value</th
							>
							<th
								class="px-4 py-3 text-right text-xs font-semibold tracking-wider text-secondary uppercase"
								>24h</th
							>
						</tr>
					</thead>
					<tbody>
						{#each extendedLeaderboard.slice(3) as entry (entry.userId)}
							<tr class="border-b border-base-300/50 transition-colors hover:bg-base-300/30">
								<td class="px-4 py-3">
									<div class="flex items-center gap-2">
										<span class="font-display text-lg text-base-content">#{entry.rank}</span>
										{#if entry.rank < entry.previousRank}
											<span class="text-sm text-success"
												>&#9650;{entry.previousRank - entry.rank}</span
											>
										{:else if entry.rank > entry.previousRank}
											<span class="text-sm text-error"
												>&#9660;{entry.rank - entry.previousRank}</span
											>
										{:else}
											<span class="text-sm text-secondary">-</span>
										{/if}
									</div>
								</td>
								<td class="px-4 py-3">
									<div class="flex items-center gap-3">
										<div
											class="flex h-8 w-8 items-center justify-center rounded-full bg-base-300 text-sm text-primary"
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
									{formatCurrency(entry.rosterValue)}
								</td>
								<td class="px-4 py-3 text-right">
									<span
										class="font-mono text-sm {entry.change24h >= 0 ? 'text-success' : 'text-error'}"
									>
										{entry.change24h >= 0 ? '+' : ''}{entry.change24h.toLocaleString()}
									</span>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>

			<!-- Your Position -->
			<div class="mt-4 overflow-hidden rounded-xl border-2 border-primary bg-primary/5">
				<table class="w-full">
					<tbody>
						<tr>
							<td class="px-4 py-3">
								<div class="flex items-center gap-2">
									<span class="font-display text-lg text-primary">#{userEntry.rank}</span>
									<span class="text-sm text-success"
										>&#9650;{userEntry.previousRank - userEntry.rank}</span
									>
								</div>
							</td>
							<td class="px-4 py-3">
								<div class="flex items-center gap-3">
									<div
										class="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-content"
									>
										Y
									</div>
									<span class="font-bold text-primary">You</span>
								</div>
							</td>
							<td class="hidden px-4 py-3 text-right sm:table-cell">
								<span class="font-mono font-bold text-primary"
									>{userEntry.totalPoints.toLocaleString()}</span
								>
							</td>
							<td class="hidden px-4 py-3 text-right font-mono text-secondary md:table-cell">
								{formatCurrency(userEntry.rosterValue)}
							</td>
							<td class="px-4 py-3 text-right">
								<span class="font-mono text-sm text-success">
									+{userEntry.change24h.toLocaleString()}
								</span>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</div>

		<!-- Sidebar -->
		<div class="space-y-6">
			<!-- Prize Pool -->
			<div class="rounded-xl border border-base-300 bg-base-200 p-6">
				<h2 class="mb-4 font-display text-xl text-base-content">Prize Pool</h2>
				<p class="mb-4 font-display text-4xl text-primary">$50,000</p>
				<p class="mb-4 text-sm text-secondary">Current period ends in 3 days</p>

				<div class="space-y-3">
					{#each prizes as prize}
						<div class="flex items-center justify-between">
							<span class="{prize.color} font-medium">{prize.rank}</span>
							<span class="font-mono font-bold text-base-content">{prize.prize}</span>
						</div>
					{/each}
				</div>
			</div>

			<!-- Your Stats -->
			<div class="rounded-xl border border-base-300 bg-base-200 p-6">
				<h2 class="mb-4 font-display text-xl text-base-content">Your Stats</h2>

				<div class="space-y-4">
					<div>
						<p class="text-sm text-secondary">Current Rank</p>
						<p class="font-display text-3xl text-primary">#{userRank}</p>
					</div>
					<div>
						<p class="text-sm text-secondary">Points to Top 25</p>
						<p class="font-mono text-xl text-base-content">
							{(extendedLeaderboard[24]?.totalPoints || 0) - userEntry.totalPoints > 0
								? `+${((extendedLeaderboard[24]?.totalPoints || 0) - userEntry.totalPoints).toLocaleString()}`
								: 'Qualified!'}
						</p>
					</div>
					<div>
						<p class="text-sm text-secondary">Estimated Prize</p>
						<p class="font-display text-2xl text-success">$100</p>
						<p class="text-xs text-secondary">Based on current rank</p>
					</div>
				</div>

				<button
					class="mt-4 w-full rounded-lg bg-primary py-3 font-bold text-primary-content transition-all hover:shadow-[0_0_20px_rgba(0,230,118,0.3)]"
				>
					Boost Your Roster
				</button>
			</div>

			<!-- Recent Movers -->
			<div class="rounded-xl border border-base-300 bg-base-200 p-6">
				<h2 class="mb-4 font-display text-xl text-base-content">Biggest Movers</h2>
				<div class="space-y-3">
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-2">
							<span class="text-success">&#9650;</span>
							<span class="text-base-content">MoonBoy</span>
						</div>
						<span class="font-mono text-sm text-success">+5 ranks</span>
					</div>
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-2">
							<span class="text-success">&#9650;</span>
							<span class="text-base-content">DiamondApe</span>
						</div>
						<span class="font-mono text-sm text-success">+3 ranks</span>
					</div>
					<div class="flex items-center justify-between">
						<div class="flex items-center gap-2">
							<span class="text-error">&#9660;</span>
							<span class="text-base-content">ChadTrader</span>
						</div>
						<span class="font-mono text-sm text-error">-2 ranks</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
