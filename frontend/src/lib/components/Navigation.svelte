<script lang="ts">
	import { page } from '$app/state';

	const navItems = [
		{ href: '/', label: 'Dashboard', icon: 'home' },
		{ href: '/marketplace', label: 'Marketplace', icon: 'store' },
		{ href: '/roster', label: 'Roster', icon: 'users' },
		{ href: '/leaderboard', label: 'Leaderboard', icon: 'trophy' },
		{ href: '/rewards', label: 'Rewards', icon: 'gift' }
	];

	function isActive(href: string): boolean {
		if (href === '/') {
			return page.url.pathname === '/';
		}
		return page.url.pathname.startsWith(href);
	}
</script>

<nav
	class="fixed top-0 right-0 left-0 z-50 border-b border-base-300 bg-base-200/95 backdrop-blur-md"
>
	<div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
		<!-- Logo -->
		<a href="/" class="flex items-center gap-2">
			<span class="font-display text-2xl tracking-tight text-primary">RISEx</span>
			<span class="font-display text-2xl tracking-tight text-base-content">Fantasy</span>
		</a>

		<!-- Navigation Links -->
		<div class="hidden items-center gap-1 md:flex">
			{#each navItems as item (item.href)}
				<a
					href={item.href}
					class="relative px-4 py-2 text-sm font-medium transition-colors duration-150
						{isActive(item.href) ? 'text-primary' : 'text-secondary hover:text-base-content'}"
				>
					{item.label}
					{#if isActive(item.href)}
						<span
							class="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-primary"
						></span>
					{/if}
				</a>
			{/each}
		</div>

		<!-- Right Side - Connect Wallet / User -->
		<div class="flex items-center gap-3">
			<button
				class="hidden rounded-lg border border-base-300 bg-base-300/50 px-4 py-2 text-sm font-medium text-base-content transition-all duration-150 hover:border-primary hover:shadow-[0_0_10px_rgba(0,230,118,0.15)] sm:block"
			>
				Connect Wallet
			</button>
			<button
				class="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-content transition-all duration-150 hover:shadow-[0_0_20px_rgba(0,230,118,0.3)]"
			>
				Sign In
			</button>
		</div>
	</div>
</nav>

<!-- Mobile Navigation -->
<nav
	class="fixed right-0 bottom-0 left-0 z-50 border-t border-base-300 bg-base-200/95 backdrop-blur-md md:hidden"
>
	<div class="flex items-center justify-around py-2">
		{#each navItems as item (item.href)}
			<a
				href={item.href}
				class="flex flex-col items-center gap-1 px-3 py-2 text-xs
					{isActive(item.href) ? 'text-primary' : 'text-secondary'}"
			>
				<span class="text-lg">
					{#if item.icon === 'home'}
						<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
							/>
						</svg>
					{:else if item.icon === 'store'}
						<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
							/>
						</svg>
					{:else if item.icon === 'users'}
						<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
							/>
						</svg>
					{:else if item.icon === 'trophy'}
						<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
							/>
						</svg>
					{:else if item.icon === 'gift'}
						<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
							/>
						</svg>
					{/if}
				</span>
				<span>{item.label}</span>
			</a>
		{/each}
	</div>
</nav>
