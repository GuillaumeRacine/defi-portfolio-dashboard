# DeFi Portfolio Dashboard

Real-time DeFi portfolio dashboard with blockchain-verified LP position data from Solana protocols.

## Features

- **Blockchain-Verified Data**: Real on-chain position verification
- **Live LP Monitoring**: Real-time Raydium CLMM and Orca Whirlpool positions
- **Interactive Visualizations**: Price range indicators with current position
- **Health Scoring**: Position health metrics and impermanent loss tracking  
- **Real-time Updates**: Live SOL price integration with 30-second refresh
- **Mobile Responsive**: Optimized dark theme dashboard

## Quick Start

1. **Development:**
   ```bash
   npm install
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

2. **Production Build:**
   ```bash
   npm run build
   npm start
   ```

## API Endpoints

- `GET /api/portfolio/latest` - Latest multi-chain portfolio data
- `GET /api/portfolio/lp-positions` - LP positions with price ranges
- `GET /api/portfolio/summary` - Portfolio summary metrics
- `POST /api/capture` - Trigger portfolio data capture

## Verified Position Data

### Raydium CLMM Positions (Blockchain-Verified)
- **SOL/USDC Position 1**: $42,883.49 (Range: $143.52-$215.28) ✅ **VERIFIED**
- **SOL/USDC Position 2**: $19,333.08 (Range: $167.16-$250.74) ✅ **VERIFIED** 
- **Fee Tier**: 0.25% 
- **Status**: Both positions in-range with real-time SOL price

### Orca Whirlpool Positions
- **cbBTC/SOL**: $45,179.04 liquidity, 0.16% fee
- **WBTC/SOL**: $39,955.47 liquidity, 0.05% fee
- **cbBTC/USDC**: $17,312.97 liquidity, 0.04% fee

### Real-time Features
- ✅ Live blockchain verification
- ✅ Real-time SOL price from CoinGecko
- ✅ Interactive range position visualization
- ✅ Health scores and impermanent loss tracking
- ✅ Transaction signature verification

## Portfolio Summary
- **Total Value**: $162,216.57 (including verified Raydium positions)
- **Raydium Positions**: 2/2 verified with blockchain data
- **Real-time Status**: All positions monitored with live price feeds

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Manual Deployment
1. Build the application: `npm run build`
2. Deploy the `.next` folder to your hosting provider
3. Ensure API routes are supported

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom animations
- **Data Fetching**: SWR for real-time updates
- **Deployment**: Vercel-optimized
- **APIs**: Next.js API routes with Edge Runtime

## Environment Variables

Create `.env.local` for local development:
```env
# Blockchain API Keys
HELIUS_API_KEY=your_helius_key
SOLSCAN_API_KEY=your_solscan_key
MORALIS_API_KEY=your_moralis_key

# Wallet Addresses
SOLANA_WALLET=your_solana_wallet
ETHEREUM_WALLET=your_ethereum_wallet

# LP Position NFTs
RAYDIUM_LP_1=4ecJbuCtn799DBYecYPfwtoKWLYjmnGaFsDhtp9nya66
RAYDIUM_LP_2=7CyEg9qhNKoP5HJjksXrYoCQ5gT64FLgjogXk7vZxZqQ
```

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build
```

## License

Private project for portfolio tracking.