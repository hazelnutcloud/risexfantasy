<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		targetDate: Date;
		label?: string;
	}

	let { targetDate, label = 'Period ends in' }: Props = $props();

	let timeLeft = $state({ days: 0, hours: 0, minutes: 0, seconds: 0 });
	let isUrgent = $state(false);

	function updateCountdown() {
		const now = new Date();
		const diff = targetDate.getTime() - now.getTime();

		if (diff <= 0) {
			timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
			return;
		}

		const days = Math.floor(diff / (1000 * 60 * 60 * 24));
		const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
		const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
		const seconds = Math.floor((diff % (1000 * 60)) / 1000);

		timeLeft = { days, hours, minutes, seconds };
		isUrgent = diff < 1000 * 60 * 60 * 24; // Less than 24 hours
	}

	onMount(() => {
		updateCountdown();
		const interval = setInterval(updateCountdown, 1000);
		return () => clearInterval(interval);
	});
</script>

<div
	class="rounded-xl border border-base-300 bg-base-200 p-4 {isUrgent ? 'border-warning/50' : ''}"
>
	<p class="mb-3 text-center text-sm text-secondary">{label}</p>

	<div class="flex items-center justify-center gap-2">
		{#if timeLeft.days > 0}
			<div class="flex flex-col items-center">
				<span class="font-display text-2xl text-base-content {isUrgent ? 'text-warning' : ''}"
					>{timeLeft.days.toString().padStart(2, '0')}</span
				>
				<span class="text-xs text-secondary">DAYS</span>
			</div>
			<span class="font-display text-2xl text-secondary">:</span>
		{/if}

		<div class="flex flex-col items-center">
			<span class="font-display text-2xl text-base-content {isUrgent ? 'text-warning' : ''}"
				>{timeLeft.hours.toString().padStart(2, '0')}</span
			>
			<span class="text-xs text-secondary">HRS</span>
		</div>
		<span class="font-display text-2xl text-secondary">:</span>

		<div class="flex flex-col items-center">
			<span class="font-display text-2xl text-base-content {isUrgent ? 'text-warning' : ''}"
				>{timeLeft.minutes.toString().padStart(2, '0')}</span
			>
			<span class="text-xs text-secondary">MIN</span>
		</div>
		<span class="font-display text-2xl text-secondary">:</span>

		<div class="flex flex-col items-center">
			<span
				class="font-display text-2xl {isUrgent
					? 'animate-pulse text-warning'
					: 'text-base-content'}">{timeLeft.seconds.toString().padStart(2, '0')}</span
			>
			<span class="text-xs text-secondary">SEC</span>
		</div>
	</div>

	{#if isUrgent}
		<p class="mt-3 text-center text-sm font-medium text-warning">
			Final stretch! Lock in your roster!
		</p>
	{/if}
</div>
