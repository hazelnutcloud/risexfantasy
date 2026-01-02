<script lang="ts">
	import { mockChatMessages, formatRelativeTime } from '$lib/stores/mockData';
	import type { ChatMessage } from '$lib/types';

	let isOpen = $state(false);
	let newMessage = $state('');
	let messages = $state<ChatMessage[]>([...mockChatMessages]);

	const onlineCount = 247;

	function sendMessage() {
		if (!newMessage.trim()) return;

		const message: ChatMessage = {
			id: `m${Date.now()}`,
			userId: 'current',
			username: 'You',
			content: newMessage.trim(),
			timestamp: new Date()
		};

		messages = [message, ...messages];
		newMessage = '';
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			sendMessage();
		}
	}

	// Highlight trader mentions
	function highlightMentions(content: string): string {
		return content.replace(
			/\b(CryptoWhale|ScalpMaster|AltHunter|DiamondHands|LeverageKing)\b/g,
			'<a href="/trader/1" class="text-primary hover:underline">$1</a>'
		);
	}
</script>

<!-- Toggle Button -->
<button
	onclick={() => (isOpen = !isOpen)}
	aria-label={isOpen ? 'Close chat' : 'Open chat'}
	class="fixed right-4 bottom-24 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg transition-all hover:shadow-[0_0_20px_rgba(0,230,118,0.4)] md:bottom-6"
>
	{#if isOpen}
		<svg class="h-6 w-6 text-primary-content" fill="none" viewBox="0 0 24 24" stroke="currentColor">
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M6 18L18 6M6 6l12 12"
			/>
		</svg>
	{:else}
		<svg class="h-6 w-6 text-primary-content" fill="none" viewBox="0 0 24 24" stroke="currentColor">
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
			/>
		</svg>
		<!-- Unread indicator -->
		<span
			class="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-error text-xs font-bold text-error-content"
		>
			3
		</span>
	{/if}
</button>

<!-- Chat Panel -->
<div
	class="fixed right-0 bottom-0 z-50 flex h-[70vh] w-full flex-col border-t border-l border-base-300 bg-base-200 transition-transform duration-300 md:top-0 md:bottom-0 md:h-full md:w-96 md:border-t-0
		{isOpen ? 'translate-x-0' : 'translate-x-full'}"
>
	<!-- Header -->
	<div class="flex items-center justify-between border-b border-base-300 bg-base-300/50 px-4 py-3">
		<div class="flex items-center gap-3">
			<h2 class="font-display text-lg text-base-content">Global Chat</h2>
			<div class="flex items-center gap-1">
				<span class="relative flex h-2 w-2">
					<span
						class="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"
					></span>
					<span class="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
				</span>
				<span class="text-xs text-primary">LIVE</span>
			</div>
		</div>
		<div class="flex items-center gap-3">
			<span class="text-xs text-secondary">{onlineCount} online</span>
			<button
				onclick={() => (isOpen = false)}
				aria-label="Close chat"
				class="text-secondary hover:text-base-content"
			>
				<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			</button>
		</div>
	</div>

	<!-- Pinned Message -->
	<div class="border-b border-base-300 bg-primary/5 px-4 py-2">
		<div class="flex items-start gap-2">
			<svg
				class="mt-0.5 h-4 w-4 flex-shrink-0 text-primary"
				fill="currentColor"
				viewBox="0 0 20 20"
			>
				<path
					d="M5 5a2 2 0 012-2h6a2 2 0 012 2v2a2 2 0 01-2 2H7a2 2 0 01-2-2V5zm0 8a2 2 0 012-2h6a2 2 0 012 2v2a2 2 0 01-2 2H7a2 2 0 01-2-2v-2z"
				/>
			</svg>
			<p class="text-xs text-secondary">
				<span class="font-semibold text-primary">Announcement:</span> Period 3 rewards distribution in
				3 days! Check your rank.
			</p>
		</div>
	</div>

	<!-- Messages -->
	<div class="flex-1 overflow-y-auto p-4">
		<div class="flex flex-col-reverse gap-4">
			{#each messages as message (message.id)}
				<div class="group flex gap-3">
					<!-- Avatar -->
					<div
						class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-base-300 text-xs font-medium text-primary"
					>
						{message.username.charAt(0)}
					</div>

					<div class="min-w-0 flex-1">
						<div class="flex items-baseline gap-2">
							<span
								class="font-semibold {message.userId === 'current'
									? 'text-primary'
									: 'text-success'}"
							>
								{message.username}
							</span>
							<span class="text-xs text-secondary">{formatRelativeTime(message.timestamp)}</span>
						</div>
						<p class="text-sm break-words text-base-content">
							{@html highlightMentions(message.content)}
						</p>
					</div>

					<!-- Actions (visible on hover) -->
					<div class="hidden gap-1 group-hover:flex">
						<button
							aria-label="Like message"
							class="rounded p-1 text-secondary hover:bg-base-300 hover:text-base-content"
						>
							<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
								/>
							</svg>
						</button>
					</div>
				</div>
			{/each}
		</div>
	</div>

	<!-- Input -->
	<div class="border-t border-base-300 p-4">
		<div class="flex gap-2">
			<input
				type="text"
				bind:value={newMessage}
				onkeydown={handleKeydown}
				placeholder="Type a message..."
				class="flex-1 rounded-lg border border-base-300 bg-base-100 px-4 py-2 text-sm text-base-content placeholder-secondary focus:border-primary focus:outline-none"
			/>
			<button
				onclick={sendMessage}
				disabled={!newMessage.trim()}
				aria-label="Send message"
				class="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-content transition-all hover:shadow-[0_0_10px_rgba(0,230,118,0.3)] disabled:cursor-not-allowed disabled:opacity-50"
			>
				<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
					/>
				</svg>
			</button>
		</div>
		<p class="mt-2 text-xs text-secondary">Press Enter to send. Mention traders with their name.</p>
	</div>
</div>

<!-- Backdrop -->
{#if isOpen}
	<button
		onclick={() => (isOpen = false)}
		class="fixed inset-0 z-40 bg-black/50 md:hidden"
		aria-label="Close chat"
	></button>
{/if}
