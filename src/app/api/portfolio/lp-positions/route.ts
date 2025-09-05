import { NextResponse } from 'next/server';

export async function GET() {
  // Mock your actual LP positions data
  const lpPositions = {
    timestamp: new Date().toISOString(),
    positions: [
      {
        positionMint: 'FE1VVxiLxdUnBw1MA7ScHXaF98i2q9oiXnhnwK6x3ZsB',
        pool: 'cbBTC/SOL',
        fee: 0.16,
        liquidity: '45179.04',
        currentPrice: 536.93,
        priceLower: 455.32,
        priceUpper: 682.51,
        inRange: true,
        rangePercent: '35.9',
        pendingFees: { 
          cbBTC: '0.00012', 
          SOL: '0.453' 
        },
        metrics: {
          rangeWidth: '42.3%',
          impermanentLoss: '2.1%',
          healthScore: 85,
          status: 'HEALTHY'
        }
      },
      {
        positionMint: 'DH2Wr385mowQ8wEi6wqWPrK4T9HxeKPbMUcumnLu9VnA',
        pool: 'WBTC/SOL',
        fee: 0.05,
        liquidity: '39955.47',
        currentPrice: 537.47,
        priceLower: 427.09,
        priceUpper: 712.07,
        inRange: true,
        rangePercent: '38.7',
        pendingFees: { 
          WBTC: '0.00008', 
          SOL: '0.300' 
        },
        metrics: {
          rangeWidth: '53.0%',
          impermanentLoss: '1.8%',
          healthScore: 90,
          status: 'HEALTHY'
        }
      },
      {
        positionMint: 'EmnwXx7swzFzABcZ2UnknPRNrFiH8shBnM5bFg6zEiZZ',
        pool: 'cbBTC/USDC',
        fee: 0.04,
        liquidity: '17312.97',
        currentPrice: 109700,
        priceLower: 106400,
        priceUpper: 121600,
        inRange: true,
        rangePercent: '21.7',
        pendingFees: { 
          cbBTC: '0.00002', 
          USDC: '215.07' 
        },
        metrics: {
          rangeWidth: '13.9%',
          impermanentLoss: '0.5%',
          healthScore: 75,
          status: 'HEALTHY'
        }
      }
    ],
    totalLiquidity: 102447.48,
    totalPendingYield: 969.33,
    estimatedAnnualYield: 16948.41,
    source: 'orca-whirlpool-lp'
  };
  
  return NextResponse.json(lpPositions);
}

export const revalidate = 30;