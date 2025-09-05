# DeFi Portfolio Dashboard

Real-time DeFi portfolio tracking with LP position monitoring, built with Next.js and optimized for Vercel deployment.

## Features

- **Real-time Portfolio Tracking**: Live data updates every 30 seconds
- **Multi-Chain Support**: Solana and Ethereum portfolio monitoring
- **LP Position Visualization**: Interactive range indicators for Orca Whirlpool positions
- **Health Monitoring**: Position health scores and risk assessments
- **Responsive Design**: Mobile-friendly dashboard with dark theme
- **API Integration**: RESTful endpoints for portfolio data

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

## LP Position Features

### Orca Whirlpool Positions
- **cbBTC/SOL**: 0.16% fee, $45,179 liquidity
- **WBTC/SOL**: 0.05% fee, $39,955 liquidity  
- **cbBTC/USDC**: 0.04% fee, $17,313 liquidity

### Real-time Monitoring
- ✅ Price range visualization
- ✅ In-range / out-of-range status
- ✅ Health scores and IL tracking
- ✅ Pending fees display

## Portfolio Summary
- **Total Value**: $102,447.48
- **Annual Yield**: $16,948.41 (16.544% APY)
- **Pending Yield**: $969.33
- **Active Positions**: 3/3 in range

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
# Add your API keys here when connecting to live data
HELIUS_API_KEY=your_helius_key
MORALIS_API_KEY=your_moralis_key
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