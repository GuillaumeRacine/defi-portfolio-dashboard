import { NextResponse } from 'next/server';

export async function GET() {
  const summary = {
    totalValue: 102447.48,
    totalYield: 16948.41,
    yieldPercentage: 16.544,
    pendingYield: 969.33,
    chains: {
      solana: {
        value: 45000,
        positions: 5,
        wallet: 'DKGQ3gqf...'
      },
      ethereum: {
        value: 57447.48,
        positions: 72,
        wallet: '0x862f2623...'
      }
    },
    lpPositions: {
      count: 3,
      totalLiquidity: 102447.48,
      inRange: 3,
      avgHealth: 83.3
    },
    lastUpdate: new Date().toISOString()
  };
  
  return NextResponse.json(summary);
}

export const revalidate = 30;