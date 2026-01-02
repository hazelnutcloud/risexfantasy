<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import Navigation from '$lib/components/Navigation.svelte';
	import GlobalChat from '$lib/components/GlobalChat.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>RISExFantasy | Too Fast for Average</title>
</svelte:head>

<div class="min-h-screen bg-base-100">
	<Navigation />

	<!-- Main content with padding for fixed navigation -->
	<main class="pt-16 pb-20 md:pb-0">
		{@render children()}
	</main>

	<!-- Global Chat -->
	<GlobalChat />
</div>
