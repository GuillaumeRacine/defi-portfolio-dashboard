# DeFi Portfolio Dashboard

A comprehensive multi-chain DeFi portfolio tracker with real-time LP position monitoring and yield farming analytics.

## ✨ Features

### 🔗 Multi-Chain Support
- **Solana**: Raydium, Orca, Cetus LP positions
- **Base**: Aerodrome Finance LP positions  
- **Ethereum/Arbitrum**: Beefy yield farming vaults
- **Cross-chain token balances**: Real-time price tracking

### 📊 Advanced Analytics
- **Responsive Dashboard**: Clean, modern dark theme interface
- **Portfolio % Allocation**: Shows position size relative to total portfolio
- **Price Range Visualization**: Interactive sliders with hover tooltips showing % swings
- **Out-of-Range Detection**: Red dot indicators for positions outside price ranges
- **Real-time Updates**: 15-minute cached API calls for optimal performance

### 💰 Yield Position Tracking
- **LP Positions**: Concentrated liquidity across multiple protocols
- **Yield Farming**: Beefy vault positions with APY tracking
- **Fee Tier Display**: Shows actual pool fees (e.g., 0.25%, 0.16%)
- **Pending Rewards**: Real-time unclaimed fees and rewards

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## 🛠 Tech Stack

- **Framework**: Next.js 14 App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data Fetching**: SWR with 15-minute caching
- **Blockchain Integration**: 
  - Solana: `@mysten/sui`, Cetus SDK
  - Ethereum: Ethers.js, Moralis API
  - Base: Aerodrome contracts
- **Deployment**: Vercel-optimized

## 🔧 API Endpoints

- `GET /api/portfolio/lp-positions` - LP positions across all chains
- `GET /api/portfolio/yield-farming` - Yield farming positions  
- `GET /api/portfolio/tokens` - Token balances across chains

All APIs cached for 15 minutes (`revalidate = 900`) for optimal performance.

## 📱 Responsive Design

The dashboard features a responsive layout that adapts to different screen sizes:

- **Desktop**: Full table view with all columns (Value, %, Pair, Protocol, Chain, Price Range, APY)
- **Mobile**: Compact view hiding Protocol, Chain, and Price Range columns
- **Tablet**: Optimized intermediate layout

## 🎨 UI Features

### Table Layout
- **Sorted by Value**: Positions ranked by dollar amount (highest first)
- **Portfolio Percentages**: Dedicated column showing each position's % of total
- **Fee Tiers**: Displayed alongside pair names (e.g., "SOL/USDC (0.25%)")
- **Block Explorer Links**: Click pair names to view positions on-chain
- **Price Formatting**: 2 decimals for values <$1000, integers for >$1000

### Visual Indicators
- **Range Sliders**: White lines showing current price position within range
- **Hover Tooltips**: Show percentage swings needed to reach range bounds
- **Red Dots**: Animated indicators for out-of-range positions
- **Summary Cards**: Total value and position count above table

## 📊 Supported Protocols

### Solana
- **Raydium CLMM**: Concentrated liquidity pools
- **Orca Whirlpools**: Multi-tier fee concentrated liquidity
- **Cetus Protocol**: SUI ecosystem DEX integration

### Base
- **Aerodrome Finance**: Next-generation AMM on Base

### Multi-Chain Yield
- **Beefy Finance**: Auto-compounding yield optimization

## 🔐 Environment Variables

Create `.env.local`:

```env
# Blockchain API Keys
HELIUS_API_KEY=your_helius_key
MORALIS_API_KEY=your_moralis_key

# Wallet Addresses  
SOLANA_WALLET=your_solana_wallet
ETHEREUM_WALLET=your_ethereum_wallet
SUI_WALLET=your_sui_wallet
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Deploy to Vercel
npx vercel --prod
```

### Build for Production
```bash
npm run build
npm start
```

## 📈 Performance Optimizations

- **API Caching**: 15-minute cache prevents excessive API calls
- **Responsive Images**: Optimized loading for different screen sizes
- **SWR Integration**: Background data updates with stale-while-revalidate
- **Edge Functions**: Fast global response times via Vercel Edge Runtime

## 🎯 Future Enhancements

- [ ] Historical performance tracking
- [ ] Portfolio rebalancing suggestions
- [ ] Push notifications for out-of-range positions
- [ ] Additional chain support (Polygon, Arbitrum, etc.)
- [ ] Advanced filtering and sorting options

## 📄 License

Private project for personal DeFi portfolio tracking.

---

**Live Demo**: [https://defi-dashboard-yourdomain.vercel.app](https://defi-dashboard-yourdomain.vercel.app)