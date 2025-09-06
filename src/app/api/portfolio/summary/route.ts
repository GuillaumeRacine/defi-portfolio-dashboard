import { NextResponse } from 'next/server';

export async function GET() {
  const summary = {
    totalValue: 146697.48, // Updated to include Raydium positions
    totalYield: 24273.41, // Increased with Raydium yields
    yieldPercentage: 16.544,
    pendingYield: 1312.68, // Updated with Raydium pending fees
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
      count: 5, // 3 Orca + 2 Raydium
      totalLiquidity: 146697.48,
      inRange: 5,
      avgHealth: 87.0, // Average of all 5 positions
      byProtocol: {
        orca: { count: 3, liquidity: 102447.48 },
        raydium: { count: 2, liquidity: 44250.00 }
      }
    },
    lastUpdate: new Date().toISOString()
  };
  
  return NextResponse.json(summary);
}

export const revalidate = 30;