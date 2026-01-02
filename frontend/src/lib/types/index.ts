// Trader types
export interface Trader {
	id: string;
	name: string;
	handle: string;
	avatar?: string;
	verified: boolean;
	stats: {
		totalPnL: number;
		winRate: number;
		avgTradeDuration: string;
		sharpeRatio: number;
		weeklyPnL: number;
		totalVolume: number;
	};
	share: {
		price: number;
		priceChange24h: number;
		totalSupply: number;
	};
	tradingStyle: 'scalper' | 'swing' | 'position';
	assetFocus: ('BTC' | 'ETH' | 'Alts')[];
	sparkline: number[];
}

// Trade types
export interface Trade {
	id: string;
	traderId: string;
	traderName: string;
	asset: string;
	type: 'long' | 'short';
	entryPrice: number;
	exitPrice?: number;
	pnl: number;
	pnlPercent: number;
	duration: string;
	timestamp: Date;
	status: 'open' | 'closed';
}

// User Portfolio types
export interface Portfolio {
	totalValue: number;
	todayPnL: number;
	todayPnLPercent: number;
	pointsEarned: number;
	leaderboardRank: number;
}

// Roster types
export interface RosterSlot {
	id: string;
	trader?: Trader;
	sharesOwned: number;
	pointsGenerating: number;
	isActive: boolean;
}

// Leaderboard types
export interface LeaderboardEntry {
	rank: number;
	previousRank: number;
	userId: string;
	username: string;
	avatar?: string;
	totalPoints: number;
	rosterValue: number;
	change24h: number;
}

// Chat types
export interface ChatMessage {
	id: string;
	userId: string;
	username: string;
	avatar?: string;
	content: string;
	timestamp: Date;
	mentions?: string[];
}

// Rewards types
export interface Reward {
	periodId: string;
	periodName: string;
	rank: number;
	points: number;
	amount: number;
	claimStatus: 'pending' | 'claimed' | 'expired';
	claimedAt?: Date;
}
