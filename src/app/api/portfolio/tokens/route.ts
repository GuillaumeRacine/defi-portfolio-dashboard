import { NextResponse } from 'next/server';
import { getAllTokens } from '@/lib/tokenFinder';

export async function GET() {
  try {
    console.log('Fetching comprehensive token balances across all chains...');
    
    const tokenData = await getAllTokens();
    
    return NextResponse.json({
      success: true,
      data: tokenData,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Error in tokens API:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch token balances',
      data: {
        wallets: [],
        totalTokensFound: 0,
        totalValueUSD: 0,
        chainsScanned: [],
        source: 'error'
      }
    }, { 
      status: 500 
    });
  }
}

export const revalidate = 900; // Cache for 15 minutes