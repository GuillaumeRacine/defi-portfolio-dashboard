import { NextResponse } from 'next/server';
import { getBeefyPositions } from '@/lib/beefyPositions';

export async function GET() {
  try {
    console.log('Fetching yield farming positions...');
    
    // Get Beefy positions
    const beefyData = await getBeefyPositions();
    
    // Structure for yield farming response
    const yieldFarmingData = {
      timestamp: new Date().toISOString(),
      positions: beefyData.positions,
      totalValue: beefyData.totalValue,
      averageApy: beefyData.totalApy,
      protocols: {
        beefy: {
          positionsCount: beefyData.beefyPositionsCount,
          totalValue: beefyData.totalValue,
          averageApy: beefyData.totalApy,
          verified: beefyData.beefyVerified,
          source: beefyData.source
        }
      },
      source: beefyData.source,
      verified: beefyData.beefyVerified
    };
    
    console.log(`Successfully fetched ${beefyData.beefyPositionsCount} yield farming positions`);
    
    return NextResponse.json(yieldFarmingData);
    
  } catch (error) {
    console.error('Error in yield farming API:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch yield farming positions',
      positions: [],
      totalValue: '0.00',
      averageApy: 0,
      protocols: {
        beefy: {
          positionsCount: 0,
          totalValue: '0.00',
          averageApy: 0,
          verified: false,
          source: 'error'
        }
      },
      source: 'error',
      verified: false
    }, { status: 500 });
  }
}

export const revalidate = 900; // Cache for 15 minutes