# RISExFantasy UI Design Prompt

## Brand Foundation

**App Name:** RISExFantasy  
**Tagline:** "Too fast for average." / "Built for traders."  
**Parent Brand:** RISEx [2025] Exchange App

---

## Brand Identity

### Color Palette

| Color Name | Hex Code | Usage |
|------------|----------|-------|
| **Primary Green (Matrix Green)** | `#00E676` or `#1DB954` | Accent color, CTAs, active states, profit indicators, highlights |
| **Deep Black** | `#0A0A0A` or `#0D0D0D` | Primary background |
| **Pure Black** | `#000000` | Secondary backgrounds, cards |
| **White** | `#FFFFFF` | Primary text, logos on dark |
| **Muted Gray** | `#6B6B6B` | Secondary text, borders |
| **Charcoal** | `#1A1A1A` | Card backgrounds, elevated surfaces |

### Typography

**Primary Display Font:** SPEEDAY (Bold/Regular)
- Use for: Headlines, hero text, key metrics, leaderboard rankings, trader names
- Character: Energetic, aggressive, speed-focused, italic/slanted aesthetic

**Secondary/Body Font:** Geist Mono (Thin through Black weights)
- Use for: Body text, data tables, charts, navigation, timestamps
- Character: Technical, precise, readable, monospace for data

**Typography Hierarchy:**
- H1: SPEEDAY Bold, 48-64px
- H2: SPEEDAY Regular, 32-40px  
- H3: Geist Mono Bold, 24-28px
- Body: Geist Mono Regular, 14-16px
- Captions/Labels: Geist Mono Light, 12px
- Data/Numbers: Geist Mono Medium, 14-18px

### Visual Art Style

**Core Aesthetic: ASCII / Halftone / Dither**

Apply these treatments to:
- Background textures with ASCII character patterns (using characters: `.`, `?`, `+`, `*`, `;`, `:`, `@`, `#`, `%`, `S`)
- Trader profile images (halftone/dither effect overlay)
- Decorative elements and section dividers
- Loading states and transitions
- Hover effects on cards

**Design Guidelines:**
- Add a blur background layer behind logos when placed over textures
- Maintain logo clearspace as shown in brand kit
- Use ASCII character grids as subtle background patterns
- Green ASCII/dither elements scattered on dark backgrounds create the signature look

---

## Brand Voice & Tone

**Personality:** Energetic / Playfully Aggressive

**Key Phrases:**
- "Too fast for average."
- "Built for traders."
- Use sharp, confident microcopy
- Short, punchy sentences
- Technical but accessible

---

## Application Overview

**RISExFantasy** is a fantasy trading platform where users collect shares of top registered traders on a perpetuals trading exchange. Similar to fantasy football, users build rosters and earn points based on trader performance.

---

## Core Features to Design

### 1. Dashboard / Home Screen

**Purpose:** Central hub showing user's portfolio, active roster performance, and market overview

**Key Components:**
- **Portfolio Summary Card**
  - Total portfolio value
  - Today's P&L (with green/red indicators)
  - Points earned this period
  - Current leaderboard rank

- **Active Roster Preview**
  - 5-7 trader cards in a horizontal scroll
  - Each card shows: Trader avatar (halftone style), name, current P&L %, points generating
  - Quick-swap button to bench

- **Live Ticker**
  - Scrolling bar showing real-time trades from traders in user's roster
  - Format: "[TraderName] Long BTC +2.5% | [TraderName] Closed ETH Short +$12,450"

- **Global Leaderboard Snippet**
  - Top 5 players with ranks, names, total points
  - "View Full Leaderboard" CTA

- **Period Countdown Timer**
  - Time remaining until rewards distribution
  - Animated urgency as deadline approaches

### 2. Trader Marketplace

**Purpose:** Browse, discover, and purchase shares of registered traders

**Key Components:**
- **Search & Filter Bar**
  - Search by trader name
  - Filters: Win rate, total P&L, share price, trading style (scalper/swing/position), asset focus (BTC/ETH/Alts)

- **Trader Cards Grid**
  - Card design:
    - Large trader avatar with halftone effect
    - Trader name (SPEEDAY font)
    - Key stats: 7D P&L, Win Rate, Total Volume
    - Share price and 24h change
    - "Buy Shares" primary CTA
    - Sparkline showing 7-day performance

- **Trending/Hot Traders Section**
  - Traders with most share purchases in last 24h
  - Fire emoji or heat indicator

- **New Traders Section**
  - Recently registered traders
  - "Early opportunity" badge styling

### 3. Trader Detail Page

**Purpose:** Deep dive into individual trader performance before buying shares

**Key Components:**
- **Hero Section**
  - Large trader avatar with ASCII background pattern
  - Name, handle, verification badge
  - Key stats row: Total P&L, Win Rate, Avg. Trade Duration, Sharpe Ratio

- **Interactive P&L Chart** ⭐ KEY FEATURE
  - Time-series chart showing trader's P&L over time
  - X-axis: Time (toggle 24H/7D/30D/All)
  - Y-axis: Cumulative P&L
  - **Trade Markers:** Clickable dots/pins on the chart at each trade
    - Green markers: Winning trades
    - Red markers: Losing trades
  - **Marker Tooltip on Hover/Click:**
    - Asset traded (BTC-PERP, ETH-PERP, etc.)
    - Position type (Long/Short)
    - Entry/Exit price
    - P&L amount and percentage
    - Duration of trade
  - Zoom and pan functionality
  - Option to toggle marker visibility

- **Trade History Table**
  - Scrollable list of recent trades
  - Columns: Asset, Type, Entry, Exit, P&L, Duration, Date
  - Sortable columns

- **Share Ownership Section**
  - Current share price
  - Total supply of shares
  - Your ownership (X shares = Y% supply)
  - Price history chart (mini)
  - Buy/Sell interface
    - Input for number of shares
    - Estimated cost/return
    - Slippage info
    - Execute trade button

- **Points Calculator**
  - Interactive tool: "If you own X% of this trader, you'll earn Y points per $1000 P&L"

### 4. Roster Management

**Purpose:** Build and manage your active trading roster

**Key Components:**
- **Active Roster Grid**
  - Visual slots for active traders (5-7 slots based on tier)
  - Drag-and-drop interface
  - Each active slot shows real-time points generation
  - Empty slots with "+" to add from bench

- **Bench Section**
  - All owned trader shares not in active roster
  - Quick "Activate" button
  - Shows shares owned for each

- **Roster Rules Card**
  - Points multiplier for current period
  - Maximum roster size
  - Lock-in deadline (if applicable)

- **Roster Performance Summary**
  - Combined P&L of active roster
  - Total points earning rate
  - Comparison to previous period

### 5. Global Leaderboard

**Purpose:** Show competitive rankings of all players

**Key Components:**
- **Main Leaderboard Table**
  - Rank (with movement indicator: ↑↓-)
  - Player name/avatar
  - Total points
  - Active roster value
  - 24h change in points

- **Time Filter Tabs**
  - This Period / All Time / Last Period

- **Your Position Highlight**
  - Sticky row showing user's rank
  - "Jump to my rank" button

- **Rewards Preview**
  - Top 3 podium visualization
  - Prize pool for current period
  - Tier breakdown (Top 10%, Top 25%, etc.)

### 6. Global Chatbox ⭐ KEY FEATURE

**Purpose:** Community engagement, real-time discussion, trading banter

**Design Approach:**
- **Persistent Sidebar or Collapsible Panel**
  - Accessible from any screen
  - Slide-in from right side
  - Minimize to icon when not active

- **Chat Components:**
  - Message feed with timestamps
  - User avatars (small, circular, halftone style)
  - Username in green accent color
  - Support for emojis and reactions
  - Highlight messages mentioning traders
  - Auto-link trader names to their profiles

- **Chat Features:**
  - "Live" indicator with green pulse
  - Online user count
  - Pinned announcements from platform
  - Slow mode indicator if enabled
  - Report/mute options

### 7. Rewards & Earnings Page

**Purpose:** Track earned rewards and claim payouts

**Key Components:**
- **Rewards Summary**
  - Current period earnings (pending)
  - Historical earnings (claimed)
  - Total lifetime earnings

- **Period History**
  - List of past periods
  - Final rank, points, rewards for each
  - Claim status

- **Claim Interface**
  - Unclaimed rewards amount
  - "Claim All" button
  - Transaction history

---

## Additional Engagement Features

### 8. Achievements & Badges
- Unlock badges for milestones: "First Trade", "Diamond Hands", "Top 100", "Trader Collector"
- Display on profile
- Subtle animation on unlock

### 9. Push Notifications / Alerts
- Visual design for in-app notifications
- Alert types: Trade alerts from roster traders, leaderboard movement, period endings, reward availability

### 10. Onboarding Flow
- Step-by-step tutorial
- First share purchase guide
- Roster building walkthrough
- Points system explanation

### 11. Mini-Games / Side Features
- "Predict the Trade" - Guess if a specific trader will be up/down in next hour
- "Hot Streak" - Bonus points for consecutive days with positive roster P&L
- Daily check-in rewards

---

## Technical UI Specifications

### Layout Principles
- Dark theme mandatory (no light mode)
- Maximum width: 1440px centered, full-bleed backgrounds
- Card-based layout with subtle borders (#1A1A1A)
- Generous spacing between sections
- Sticky navigation on scroll

### Animation Guidelines
- Subtle hover scales (1.02-1.05x)
- Number counters animate on load
- Chart draw-in animations
- Staggered card reveals on page load
- Pulsing glow effect on live elements
- ASCII character "rain" effect for loading states

### Responsive Breakpoints
- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: < 768px

### Component Patterns
- Cards: Rounded corners (8-12px), subtle shadow, hover glow in green
- Buttons: Sharp corners or pill shape, green fill primary, outline secondary
- Inputs: Dark background, green focus border, monospace text
- Tables: Alternating row backgrounds, fixed headers

---

## Key Screens Priority

1. **Dashboard** - Most visited, must nail the experience
2. **Trader Detail with Chart** - Critical for informed decisions
3. **Roster Management** - Core game mechanic
4. **Global Chat** - Community stickiness
5. **Marketplace** - Discovery and growth
6. **Leaderboard** - Competition and motivation

---

## Mood Board References

The design should evoke:
- Matrix-style digital rain aesthetics
- Bloomberg Terminal sophistication
- Crypto exchange dashboards (Binance, Bybit dark modes)
- Esports team selection screens
- Fantasy sports draft interfaces
- Retro terminal/CLI aesthetics with modern polish

---

## Summary

RISExFantasy should feel like a **high-stakes, sophisticated trading game** - not a gambling platform. The ASCII/halftone art style, combined with the dark theme and matrix green accents, creates a unique identity that's **technical, competitive, and energetic**. Every element should reinforce the feeling of speed, precision, and the thrill of strategic competition.

The design must balance **information density** (traders need data) with **visual clarity** (users shouldn't feel overwhelmed). Use the SPEEDAY font to create moments of energy and impact, while Geist Mono keeps data readable and professional.

**Key Differentiator:** The interactive P&L chart with trade markers transforms this from a simple fantasy game into a serious analytical tool - users can study trader behavior, understand strategies, and make informed decisions about their roster.

---

*Design System Version: 1.0*  
*Brand Kit Reference: RISEx_Brand_Kit.pdf*
