'use client';

import { useState, useEffect } from 'react';
import useSWR from 'swr';
import PortfolioSummary from '@/components/PortfolioSummary';
import LPPositionCard from '@/components/LPPositionCard';
import TokenHoldings from '@/components/TokenHoldings';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function Dashboard() {
  const { data: portfolio, error: portfolioError, mutate: mutatePortfolio } = useSWR('/api/portfolio/latest', fetcher, {
    refreshInterval: 30000 // 30 seconds
  });
  
  const { data: lpPositions, error: lpError, mutate: mutateLp } = useSWR('/api/portfolio/lp-positions', fetcher, {
    refreshInterval: 30000
  });

  const { data: summary } = useSWR('/api/portfolio/summary', fetcher, {
    refreshInterval: 30000
  });

  const [lastUpdate, setLastUpdate] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    setLastUpdate(new Date().toLocaleTimeString());
  }, [portfolio, lpPositions]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        mutatePortfolio(),
        mutateLp(),
        // Trigger capture from original backend
        fetch('/api/capture', { method: 'POST' })
      ]);
    } finally {
      setIsRefreshing(false);
    }
  };

  if (portfolioError || lpError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">⚠️ Connection Error</h1>
          <p className="text-gray-400 mb-4">Unable to fetch portfolio data</p>
          <button 
            onClick={handleRefresh}
            className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-medium"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Header */}
      <nav className="bg-gray-800/50 backdrop-blur-lg border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              🏊 DeFi Portfolio Tracker
            </h1>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-400">
                Last updated: {lastUpdate || 'Loading...'}
              </div>
              <button 
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
              >
                <span className={isRefreshing ? 'animate-spin' : ''}>
                  {isRefreshing ? '⏳' : '🔄'}
                </span>
                <span>{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Portfolio Summary */}
        <PortfolioSummary data={summary} />
        
        {/* LP Positions */}
        <div className="bg-gray-800/50 backdrop-blur rounded-xl border border-gray-700 p-6">
          <h2 className="text-xl font-bold mb-6 flex items-center justify-between">
            <span>🏊 Concentrated Liquidity Positions</span>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-blue-400">🟦 Orca: 3</span>
              <span className="text-purple-400">🟪 Raydium: 2</span>
            </div>
          </h2>
          
          {!lpPositions ? (
            <div className="flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-400"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {lpPositions?.positions?.map((position: any, idx: number) => (
                <LPPositionCard key={idx} position={position} />
              ))}
            </div>
          )}
        </div>

        {/* Token Holdings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TokenHoldings 
            title="🟢 Solana Holdings" 
            holdings={portfolio?.chains?.solana?.positions || []}
            type="solana"
            isLoading={!portfolio}
          />
          <TokenHoldings 
            title="🔵 Ethereum Holdings"
            holdings={portfolio?.chains?.ethereum?.positions || []} 
            type="ethereum"
            isLoading={!portfolio}
          />
        </div>
      </div>
    </div>
  );
}