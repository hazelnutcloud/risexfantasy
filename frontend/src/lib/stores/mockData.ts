import type {
	Trader,
	Trade,
	Portfolio,
	LeaderboardEntry,
	RosterSlot,
	ChatMessage
} from '$lib/types';

// Mock Traders
export const mockTraders: Trader[] = [
	{
		id: '1',
		name: 'CryptoWhale',
		handle: '@cryptowhale',
		verified: true,
		stats: {
			totalPnL: 2450000,
			winRate: 78.5,
			avgTradeDuration: '4h 23m',
			sharpeRatio: 2.4,
			weeklyPnL: 125000,
			totalVolume: 45000000
		},
		share: {
			price: 12.5,
			priceChange24h: 8.2,
			totalSupply: 10000
		},
		tradingStyle: 'swing',
		assetFocus: ['BTC', 'ETH'],
		sparkline: [10, 12, 11, 15, 14, 18, 20, 19, 22, 25, 24, 28]
	},
	{
		id: '2',
		name: 'ScalpMaster',
		handle: '@scalpmaster',
		verified: true,
		stats: {
			totalPnL: 890000,
			winRate: 82.3,
			avgTradeDuration: '12m',
			sharpeRatio: 1.9,
			weeklyPnL: 45000,
			totalVolume: 120000000
		},
		share: {
			price: 8.75,
			priceChange24h: -2.1,
			totalSupply: 15000
		},
		tradingStyle: 'scalper',
		assetFocus: ['BTC'],
		sparkline: [20, 22, 19, 21, 23, 20, 18, 19, 17, 18, 16, 17]
	},
	{
		id: '3',
		name: 'AltHunter',
		handle: '@althunter',
		verified: false,
		stats: {
			totalPnL: 567000,
			winRate: 65.8,
			avgTradeDuration: '2d 4h',
			sharpeRatio: 1.5,
			weeklyPnL: 78000,
			totalVolume: 8500000
		},
		share: {
			price: 5.2,
			priceChange24h: 15.3,
			totalSupply: 20000
		},
		tradingStyle: 'position',
		assetFocus: ['Alts'],
		sparkline: [5, 6, 8, 7, 10, 12, 15, 18, 16, 20, 22, 25]
	},
	{
		id: '4',
		name: 'DiamondHands',
		handle: '@diamondhands',
		verified: true,
		stats: {
			totalPnL: 1200000,
			winRate: 71.2,
			avgTradeDuration: '8h 15m',
			sharpeRatio: 2.1,
			weeklyPnL: 92000,
			totalVolume: 32000000
		},
		share: {
			price: 9.8,
			priceChange24h: 4.5,
			totalSupply: 12000
		},
		tradingStyle: 'swing',
		assetFocus: ['BTC', 'ETH', 'Alts'],
		sparkline: [8, 9, 10, 12, 11, 13, 15, 14, 16, 18, 17, 19]
	},
	{
		id: '5',
		name: 'LeverageKing',
		handle: '@leverageking',
		verified: true,
		stats: {
			totalPnL: 3200000,
			winRate: 68.9,
			avgTradeDuration: '1h 45m',
			sharpeRatio: 2.8,
			weeklyPnL: 210000,
			totalVolume: 85000000
		},
		share: {
			price: 18.25,
			priceChange24h: 12.8,
			totalSupply: 8000
		},
		tradingStyle: 'scalper',
		assetFocus: ['BTC', 'ETH'],
		sparkline: [15, 18, 20, 22, 25, 28, 30, 32, 35, 38, 40, 45]
	}
];

// Mock Recent Trades
export const mockTrades: Trade[] = [
	{
		id: '1',
		traderId: '1',
		traderName: 'CryptoWhale',
		asset: 'BTC-PERP',
		type: 'long',
		entryPrice: 42500,
		exitPrice: 43200,
		pnl: 14000,
		pnlPercent: 2.5,
		duration: '3h 12m',
		timestamp: new Date(Date.now() - 1000 * 60 * 5),
		status: 'closed'
	},
	{
		id: '2',
		traderId: '2',
		traderName: 'ScalpMaster',
		asset: 'ETH-PERP',
		type: 'short',
		entryPrice: 2280,
		exitPrice: 2245,
		pnl: 3500,
		pnlPercent: 1.5,
		duration: '8m',
		timestamp: new Date(Date.now() - 1000 * 60 * 12),
		status: 'closed'
	},
	{
		id: '3',
		traderId: '5',
		traderName: 'LeverageKing',
		asset: 'BTC-PERP',
		type: 'long',
		entryPrice: 43100,
		pnl: 8500,
		pnlPercent: 1.8,
		duration: '45m',
		timestamp: new Date(Date.now() - 1000 * 60 * 2),
		status: 'open'
	}
];

// Mock Portfolio
export const mockPortfolio: Portfolio = {
	totalValue: 15420.5,
	todayPnL: 1250.0,
	todayPnLPercent: 8.8,
	pointsEarned: 12500,
	leaderboardRank: 47
};

// Mock Roster
export const mockRoster: RosterSlot[] = [
	{ id: '1', trader: mockTraders[0], sharesOwned: 50, pointsGenerating: 125, isActive: true },
	{ id: '2', trader: mockTraders[1], sharesOwned: 100, pointsGenerating: 87, isActive: true },
	{ id: '3', trader: mockTraders[4], sharesOwned: 25, pointsGenerating: 210, isActive: true },
	{ id: '4', trader: mockTraders[3], sharesOwned: 75, pointsGenerating: 92, isActive: true },
	{ id: '5', trader: undefined, sharesOwned: 0, pointsGenerating: 0, isActive: true }
];

// Mock Leaderboard
export const mockLeaderboard: LeaderboardEntry[] = [
	{
		rank: 1,
		previousRank: 1,
		userId: 'u1',
		username: 'TraderAlpha',
		totalPoints: 52400,
		rosterValue: 45000,
		change24h: 1200
	},
	{
		rank: 2,
		previousRank: 3,
		userId: 'u2',
		username: 'MoonBoy',
		totalPoints: 48900,
		rosterValue: 38000,
		change24h: 2100
	},
	{
		rank: 3,
		previousRank: 2,
		userId: 'u3',
		username: 'ChadTrader',
		totalPoints: 47200,
		rosterValue: 42000,
		change24h: -500
	},
	{
		rank: 4,
		previousRank: 5,
		userId: 'u4',
		username: 'DiamondApe',
		totalPoints: 45100,
		rosterValue: 35000,
		change24h: 1800
	},
	{
		rank: 5,
		previousRank: 4,
		userId: 'u5',
		username: 'SatoshiFan',
		totalPoints: 44500,
		rosterValue: 40000,
		change24h: 200
	}
];

// Mock Chat Messages
export const mockChatMessages: ChatMessage[] = [
	{
		id: '1',
		userId: 'u1',
		username: 'TraderAlpha',
		content: 'LeverageKing just opened a massive long on BTC!',
		timestamp: new Date(Date.now() - 1000 * 60 * 2),
		mentions: ['LeverageKing']
	},
	{
		id: '2',
		userId: 'u2',
		username: 'MoonBoy',
		content: 'Loading up on CryptoWhale shares before the pump',
		timestamp: new Date(Date.now() - 1000 * 60 * 5),
		mentions: ['CryptoWhale']
	},
	{
		id: '3',
		userId: 'u3',
		username: 'ChadTrader',
		content: 'This week is going to be huge for perps',
		timestamp: new Date(Date.now() - 1000 * 60 * 8)
	}
];

// Format currency
export function formatCurrency(value: number, compact = false): string {
	if (compact && Math.abs(value) >= 1000000) {
		return `$${(value / 1000000).toFixed(2)}M`;
	}
	if (compact && Math.abs(value) >= 1000) {
		return `$${(value / 1000).toFixed(1)}K`;
	}
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
		minimumFractionDigits: 2
	}).format(value);
}

// Format percentage
export function formatPercent(value: number): string {
	const sign = value >= 0 ? '+' : '';
	return `${sign}${value.toFixed(2)}%`;
}

// Format relative time
export function formatRelativeTime(date: Date): string {
	const now = new Date();
	const diffMs = now.getTime() - date.getTime();
	const diffMins = Math.floor(diffMs / (1000 * 60));

	if (diffMins < 1) return 'Just now';
	if (diffMins < 60) return `${diffMins}m ago`;

	const diffHours = Math.floor(diffMins / 60);
	if (diffHours < 24) return `${diffHours}h ago`;

	const diffDays = Math.floor(diffHours / 24);
	return `${diffDays}d ago`;
}
