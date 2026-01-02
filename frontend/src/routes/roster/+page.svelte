<script lang="ts">
	import TraderCard from '$lib/components/TraderCard.svelte';
	import { mockRoster, mockTraders, formatCurrency } from '$lib/stores/mockData';

	// Roster state
	let roster = $state([...mockRoster]);

	// Bench traders (not in active roster)
	const benchTraders = $derived(() => {
		const activeIds = roster.filter((s) => s.trader).map((s) => s.trader!.id);
		return mockTraders.filter((t) => !activeIds.includes(t.id));
	});

	// Total stats
	const totalPointsPerHour = $derived(roster.reduce((sum, slot) => sum + slot.pointsGenerating, 0));
	const totalRosterValue = $derived(
		roster.reduce((sum, slot) => {
			if (slot.trader) {
				return sum + slot.sharesOwned * slot.trader.share.price;
			}
			return sum;
		}, 0)
	);
	const activeSlots = $derived(roster.filter((s) => s.trader).length);
	const maxSlots = 5;
</script>

<div class="mx-auto max-w-7xl px-4 py-6">
	<!-- Header -->
	<div class="mb-8">
		<h1 class="font-display text-4xl tracking-tight text-base-content md:text-5xl">
			Roster Management
		</h1>
		<p class="mt-2 text-secondary">
			Build and manage your active trading roster to maximize points.
		</p>
	</div>

	<!-- Roster Stats -->
	<div class="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
		<div class="rounded-xl border border-base-300 bg-base-200 p-4">
			<p class="text-sm text-secondary">Active Slots</p>
			<p class="font-display text-3xl text-base-content">
				{activeSlots}<span class="text-secondary">/{maxSlots}</span>
			</p>
		</div>
		<div class="rounded-xl border border-base-300 bg-base-200 p-4">
			<p class="text-sm text-secondary">Roster Value</p>
			<p class="font-display text-3xl text-primary">{formatCurrency(totalRosterValue)}</p>
		</div>
		<div class="rounded-xl border border-base-300 bg-base-200 p-4">
			<p class="text-sm text-secondary">Points/Hour</p>
			<div class="flex items-center gap-2">
				<span class="h-2 w-2 animate-pulse rounded-full bg-primary"></span>
				<p class="font-display text-3xl text-primary">+{totalPointsPerHour}</p>
			</div>
		</div>
		<div class="rounded-xl border border-base-300 bg-base-200 p-4">
			<p class="text-sm text-secondary">Est. Daily Points</p>
			<p class="font-display text-3xl text-base-content">
				{(totalPointsPerHour * 24).toLocaleString()}
			</p>
		</div>
	</div>

	<!-- Roster Rules -->
	<div class="mb-8 rounded-xl border border-primary/30 bg-primary/5 p-4">
		<div class="flex items-start gap-3">
			<svg
				class="mt-0.5 h-5 w-5 flex-shrink-0 text-primary"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
				/>
			</svg>
			<div>
				<p class="font-semibold text-primary">Roster Rules</p>
				<ul class="mt-1 space-y-1 text-sm text-secondary">
					<li>Maximum {maxSlots} active traders per roster</li>
					<li>Points are earned based on your share ownership percentage</li>
					<li>Roster changes take effect immediately</li>
					<li>Current period multiplier: <span class="font-semibold text-primary">1.5x</span></li>
				</ul>
			</div>
		</div>
	</div>

	<!-- Active Roster -->
	<div class="mb-8">
		<h2 class="mb-4 font-display text-2xl text-base-content">Active Roster</h2>
		<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
			{#each roster as slot, index (slot.id)}
				{#if slot.trader}
					<div class="relative">
						<TraderCard
							trader={slot.trader}
							sharesOwned={slot.sharesOwned}
							pointsGenerating={slot.pointsGenerating}
						/>
						<!-- Remove button -->
						<button
							onclick={() => {
								roster[index] = { ...slot, trader: undefined, sharesOwned: 0, pointsGenerating: 0 };
							}}
							aria-label="Remove trader from roster"
							class="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border border-base-300 bg-base-200 text-secondary transition-all hover:border-error hover:bg-error hover:text-error-content"
						>
							<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						</button>
					</div>
				{:else}
					<!-- Empty Slot -->
					<div
						class="flex min-h-[280px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-base-300 bg-base-200/30 p-4 transition-all hover:border-primary/50"
					>
						<div
							class="mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-secondary"
						>
							<svg
								class="h-8 w-8 text-secondary"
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
						<p class="font-medium text-secondary">Slot {index + 1}</p>
						<p class="text-sm text-secondary/70">Add from bench below</p>
					</div>
				{/if}
			{/each}
		</div>
	</div>

	<!-- Bench -->
	<div>
		<div class="mb-4 flex items-center justify-between">
			<h2 class="font-display text-2xl text-base-content">Bench</h2>
			<a href="/marketplace" class="text-sm text-primary hover:underline">
				Buy More Traders &rarr;
			</a>
		</div>

		{#if benchTraders().length > 0}
			<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{#each benchTraders() as trader (trader.id)}
					<div class="relative">
						<TraderCard {trader} sharesOwned={25} />
						<!-- Activate button -->
						<button
							onclick={() => {
								const emptySlot = roster.findIndex((s) => !s.trader);
								if (emptySlot !== -1) {
									roster[emptySlot] = {
										...roster[emptySlot],
										trader,
										sharesOwned: 25,
										pointsGenerating: Math.floor(Math.random() * 100) + 50
									};
								}
							}}
							disabled={activeSlots >= maxSlots}
							aria-label="Add trader to roster"
							class="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border border-primary bg-primary text-primary-content transition-all hover:shadow-[0_0_15px_rgba(0,230,118,0.3)] disabled:cursor-not-allowed disabled:opacity-50"
						>
							<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M12 4v16m8-8H4"
								/>
							</svg>
						</button>
					</div>
				{/each}
			</div>
		{:else}
			<div
				class="flex flex-col items-center justify-center rounded-xl border border-base-300 bg-base-200 py-12"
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
						d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
					/>
				</svg>
				<p class="text-lg font-medium text-base-content">Your bench is empty</p>
				<p class="mb-4 text-sm text-secondary">All your traders are in the active roster</p>
				<a
					href="/marketplace"
					class="rounded-lg bg-primary px-6 py-2 font-bold text-primary-content transition-all hover:shadow-[0_0_20px_rgba(0,230,118,0.3)]"
				>
					Browse Marketplace
				</a>
			</div>
		{/if}
	</div>
</div>
