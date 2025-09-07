'use client';

import { useState, useEffect } from 'react';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function Dashboard() {
  const { data: lpPositions, error: lpError, mutate: mutateLp } = useSWR('/api/portfolio/lp-positions', fetcher, {
    refreshInterval: 30000
  });

  const { data: yieldFarming, error: yieldError, mutate: mutateYield } = useSWR('/api/portfolio/yield-farming', fetcher, {
    refreshInterval: 300000
  });

  const { data: tokens, error: tokensError, mutate: mutateTokens } = useSWR('/api/portfolio/tokens', fetcher, {
    refreshInterval: 60000
  });

  const [lastUpdate, setLastUpdate] = useState<string>('');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [expandedYieldPositions, setExpandedYieldPositions] = useState<Set<number>>(new Set());
  const [expandedLpPositions, setExpandedLpPositions] = useState<Set<number>>(new Set());

  useEffect(() => {
    setLastUpdate(new Date().toLocaleTimeString());
  }, [lpPositions, yieldFarming, tokens]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([mutateLp(), mutateYield(), mutateTokens()]);
    } finally {
      setIsRefreshing(false);
    }
  };

  const toggleYieldPosition = (idx: number) => {
    const newExpanded = new Set(expandedYieldPositions);
    if (newExpanded.has(idx)) {
      newExpanded.delete(idx);
    } else {
      newExpanded.add(idx);
    }
    setExpandedYieldPositions(newExpanded);
  };

  const toggleLpPosition = (idx: number) => {
    const newExpanded = new Set(expandedLpPositions);
    if (newExpanded.has(idx)) {
      newExpanded.delete(idx);
    } else {
      newExpanded.add(idx);
    }
    setExpandedLpPositions(newExpanded);
  };

  if (lpError || yieldError || tokensError) {
    return (
      <div className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-lg font-medium mb-3 text-red-400">Connection Error</h1>
          <button onClick={handleRefresh} className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-100 text-xs rounded">
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Combine all yield positions (LP + Yield Farming)
  const allYieldPositions = [
    ...(lpPositions?.positions || []).map((pos: any) => ({...pos, type: 'clm', protocol: pos.protocol || 'LP'})),
    ...(yieldFarming?.positions || []).map((pos: any) => ({...pos, type: 'yield'}))
  ].sort((a, b) => {
    const aValue = parseFloat(a.underlyingValue || a.liquidity || '0');
    const bValue = parseFloat(b.underlyingValue || b.liquidity || '0');
    return bValue - aValue; // Sort by value descending
  });

  const totalPortfolioValue = 
    (yieldFarming?.totalValue ? parseFloat(yieldFarming.totalValue) : 0) + 
    (lpPositions?.totalLiquidity ? parseFloat(lpPositions.totalLiquidity) : 0) +
    (tokens?.data?.totalValueUSD || 0);

  const totalYieldValue = 
    (yieldFarming?.totalValue ? parseFloat(yieldFarming.totalValue) : 0) + 
    (lpPositions?.totalLiquidity ? parseFloat(lpPositions.totalLiquidity) : 0);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-light">
      {/* Header */}
      <div className="border-b border-gray-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-sm font-normal text-gray-100">Portfolio Overview</h1>
            <div className="text-xs text-gray-400 mt-0.5 font-light">
              Total Value: ${totalPortfolioValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 font-light">{lastUpdate}</span>
            <button 
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="px-3 py-1 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 text-xs rounded transition-colors font-light"
            >
              {isRefreshing ? 'Updating...' : 'Refresh'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-4">
        
        {/* Yield Positions Summary Card */}
        <div className="bg-gray-900 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-normal text-gray-100">Total Yield Positions</h2>
              <div className="text-2xl font-light text-gray-100 mt-1">
                ${Math.round(totalYieldValue).toLocaleString()}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500 font-light">Active Positions</div>
              <div className="text-lg font-light text-gray-300">{allYieldPositions.length}</div>
            </div>
          </div>
        </div>

        {/* Yield Positions Table */}
        <div className="bg-gray-900 rounded-lg overflow-hidden">
          <div className="px-4 py-2.5 border-b border-gray-800">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-normal uppercase tracking-wide text-gray-300">Yield Positions</h2>
            </div>
          </div>
          
          {/* Table Headers */}
          <div className="px-4 py-3 border-b border-gray-700 bg-gray-800">
            <div className="grid grid-cols-5 lg:grid-cols-12 gap-2 items-center text-xs text-gray-300 font-medium uppercase tracking-wide">
              <div className="col-span-1 lg:col-span-2">Value</div>
              <div className="col-span-1">%</div>
              <div className="col-span-2 lg:col-span-2">Pair</div>
              <div className="hidden lg:block lg:col-span-1">Protocol</div>
              <div className="hidden lg:block lg:col-span-1">Chain</div>
              <div className="hidden lg:block lg:col-span-4">Price Range</div>
              <div className="col-span-1 text-right">APY</div>
            </div>
          </div>
          
          {!lpPositions || !yieldFarming ? (
            <div className="p-8 text-center">
              <div className="animate-pulse text-xs text-gray-500">Loading positions...</div>
            </div>
          ) : allYieldPositions.length > 0 ? (
            <div className="divide-y divide-gray-800">
              {allYieldPositions.map((position: any, idx: number) => {
                const isExpanded = (position.type === 'yield' ? expandedYieldPositions : expandedLpPositions).has(idx);
                
                // Generate block explorer URL based on chain and position ID
                const getExplorerUrl = () => {
                  if (!position.positionId && !position.positionNft) return null;
                  const id = position.positionId || position.positionNft;
                  
                  switch(position.chain?.toLowerCase()) {
                    case 'base':
                      return `https://basescan.org/address/${id}`;
                    case 'ethereum':
                    case 'eth':
                      return `https://etherscan.io/address/${id}`;
                    case 'arbitrum':
                    case 'arb':
                      return `https://arbiscan.io/address/${id}`;
                    case 'solana':
                    case 'sol':
                      return `https://solscan.io/account/${id}`;
                    case 'sui':
                      return `https://suiscan.xyz/mainnet/object/${id}`;
                    default:
                      return null;
                  }
                };
                
                const explorerUrl = getExplorerUrl();
                
                return (
                  <div key={idx} className="hover:bg-gray-800/30 transition-colors">
                    <button
                      onClick={() => position.type === 'yield' ? toggleYieldPosition(idx) : toggleLpPosition(idx)}
                      className="w-full px-4 py-2.5 text-left"
                    >
                      <div className="grid grid-cols-5 lg:grid-cols-12 gap-2 items-center">
                        {/* Value */}
                        <div className="col-span-1 lg:col-span-2 flex items-center">
                          <span className="text-xs text-gray-500 font-light">
                            ${Math.round(parseFloat(position.underlyingValue || position.liquidity || '0')).toLocaleString()}
                          </span>
                        </div>
                        
                        {/* Portfolio Percentage */}
                        <div className="col-span-1 flex items-center">
                          <span className="text-xs text-gray-500 font-light">
                            {((parseFloat(position.underlyingValue || position.liquidity || '0') / totalYieldValue) * 100).toFixed(1)}%
                          </span>
                        </div>
                        
                        {/* Pair with Fee Tier */}
                        <div className="col-span-2 lg:col-span-2 flex items-center">
                          {explorerUrl ? (
                            <a 
                              href={explorerUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-light text-blue-400 hover:text-blue-300 hover:underline"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {position.type === 'yield' ? position.vaultName : position.pool}
                              {position.fee && position.type !== 'yield' ? (
                                <span className="text-gray-500 ml-1">
                                  ({position.fee.toFixed(2)}%)
                                </span>
                              ) : null}
                            </a>
                          ) : (
                            <span className="text-xs font-light text-gray-100">
                              {position.type === 'yield' ? position.vaultName : position.pool}
                              {position.fee && position.type !== 'yield' ? (
                                <span className="text-gray-500 ml-1">
                                  ({position.fee.toFixed(2)}%)
                                </span>
                              ) : null}
                            </span>
                          )}
                        </div>
                        
                        {/* Protocol */}
                        <div className="hidden lg:block lg:col-span-1 flex items-center">
                          <span className="text-xs text-gray-400 font-light">{position.protocol}</span>
                        </div>
                        
                        {/* Chain */}
                        <div className="hidden lg:block lg:col-span-1 flex items-center">
                          <span className="text-xs text-gray-400 font-light">{position.chain || 'N/A'}</span>
                        </div>
                        
                        {/* Price Range with Values and Hover Percentages */}
                        <div className="hidden lg:block lg:col-span-4 flex items-center">
                          {position.type !== 'yield' && position.priceLower && position.priceUpper ? (
                            <div className="flex items-center gap-2 w-full group">
                              {/* Lower bound with tooltip */}
                              <div className="relative">
                                <span className="text-xs text-gray-500 w-20 text-right font-light block cursor-help">
                                  ${position.priceLower < 1000 ? position.priceLower.toFixed(2) : position.priceLower.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}
                                </span>
                                {/* Tooltip on hover */}
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 px-2 py-1 bg-gray-800 text-xs text-gray-300 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                  {position.inRange ? 
                                    `-${((position.currentPrice - position.priceLower) / position.currentPrice * 100).toFixed(1)}%` : 
                                    position.currentPrice < position.priceLower ? 
                                      `+${((position.priceLower - position.currentPrice) / position.currentPrice * 100).toFixed(1)}%` : 
                                      `-${((position.currentPrice - position.priceLower) / position.currentPrice * 100).toFixed(1)}%`
                                  }
                                </div>
                              </div>
                              
                              {/* Range Bar */}
                              <div className="flex-1 h-1 bg-gray-700 relative">
                                {/* Base line */}
                                <div className="absolute h-full w-full bg-gray-600"></div>
                                
                                {/* Position indicator */}
                                <div 
                                  className={`absolute w-0.5 h-3 -mt-1 ${position.inRange ? 'bg-white' : 'bg-red-400'}`}
                                  style={{
                                    left: position.inRange 
                                      ? `${Math.min(100, Math.max(0, ((position.currentPrice - position.priceLower) / (position.priceUpper - position.priceLower)) * 100))}%`
                                      : position.currentPrice < position.priceLower ? '0%' : '100%',
                                    transform: 'translateX(-50%)'
                                  }}
                                />
                              </div>
                              
                              {/* Upper bound with tooltip */}
                              <div className="relative">
                                <span className="text-xs text-gray-500 w-20 font-light block cursor-help">
                                  ${position.priceUpper < 1000 ? position.priceUpper.toFixed(2) : position.priceUpper.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}
                                </span>
                                {/* Tooltip on hover */}
                                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 px-2 py-1 bg-gray-800 text-xs text-gray-300 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                  {position.inRange ? 
                                    `+${((position.priceUpper - position.currentPrice) / position.currentPrice * 100).toFixed(1)}%` : 
                                    position.currentPrice > position.priceUpper ? 
                                      `-${((position.currentPrice - position.priceUpper) / position.currentPrice * 100).toFixed(1)}%` : 
                                      `+${((position.priceUpper - position.currentPrice) / position.currentPrice * 100).toFixed(1)}%`
                                  }
                                </div>
                              </div>
                              
                              {/* Current Price with Red Dot for Out of Range */}
                              <div className="flex items-center gap-1">
                                {!position.inRange && (
                                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                                )}
                                <span className={`text-xs ${position.inRange ? 'text-gray-300' : 'text-red-400'} w-24 font-light`}>
                                  @ ${position.currentPrice < 1000 ? position.currentPrice.toFixed(2) : position.currentPrice.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <span className="text-xs text-gray-500 font-light">-</span>
                          )}
                        </div>
                        
                        {/* APY */}
                        <div className="col-span-1 text-right flex items-center justify-end">
                          <span className="text-xs text-gray-300 font-light">{(position.apy || 0).toFixed(1)}%</span>
                        </div>
                      </div>
                    </button>
                    
                    {/* Expanded Details */}
                    {isExpanded && (
                      <div className="px-4 pb-3 border-t border-gray-800">
                        <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                          {position.type === 'yield' ? (
                            <>
                              <div className="text-gray-500">Assets</div>
                              <div className="text-gray-300 text-right">{position.assets?.join(', ') || 'N/A'}</div>
                              <div className="text-gray-500">mooTokens</div>
                              <div className="text-gray-300 text-right">{parseFloat(position.mooTokenBalance || '0').toFixed(4)}</div>
                            </>
                          ) : (
                            <>
                              <div className="text-gray-500">Current Price</div>
                              <div className="text-gray-300 text-right">{position.currentPrice?.toFixed(4) || 'N/A'}</div>
                              <div className="text-gray-500">Price Range</div>
                              <div className="text-gray-300 text-right">
                                {position.priceLower?.toFixed(2)} - {position.priceUpper?.toFixed(2)}
                              </div>
                              {position.pendingFees && (
                                <>
                                  <div className="text-gray-500">Pending Fees</div>
                                  <div className="text-gray-300 text-right">
                                    {Object.entries(position.pendingFees).map(([token, amount]: [string, any]) => 
                                      `${parseFloat(amount).toFixed(4)} ${token}`
                                    ).join(', ')}
                                  </div>
                                </>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="text-xs text-gray-500">No yield positions found</p>
            </div>
          )}
        </div>

        {/* Token Holdings */}
        <div className="bg-gray-900 rounded-lg overflow-hidden">
          <div className="px-4 py-2.5 border-b border-gray-800">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-normal uppercase tracking-wide text-gray-300">Token Holdings</h2>
              <div className="text-xs text-gray-500 font-light">
                {tokens?.data?.allTokensSorted?.length || 0} tokens • ${tokens?.data?.totalValueUSD?.toLocaleString(undefined, {maximumFractionDigits: 0}) || '0'}
              </div>
            </div>
          </div>
          
          {!tokens ? (
            <div className="p-8 text-center">
              <div className="animate-pulse text-xs text-gray-500 font-light">Loading tokens...</div>
            </div>
          ) : tokens.data?.allTokensSorted?.length > 0 ? (
            <div className="divide-y divide-gray-800">
              {tokens.data.allTokensSorted.map((token: any, idx: number) => (
                <div key={idx} className="px-4 py-2 flex items-center justify-between hover:bg-gray-800/30 transition-colors">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                      <span className="text-xs font-light text-gray-400">{token.symbol.charAt(0)}</span>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-light text-gray-100">{token.symbol}</span>
                        <span className="px-1.5 py-0.5 text-xs bg-gray-800 text-gray-400 rounded font-light">
                          {token.chain.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 mt-0.5 font-light">
                        {parseFloat(token.balanceFormatted).toLocaleString(undefined, {maximumFractionDigits: 4})}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-sm font-normal text-gray-100">
                      ${token.balanceUSD.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                    </div>
                  </div>
                </div>
              ))}
              
              {tokens.data.totalTokensFound > tokens.data.allTokensSorted.length && (
                <div className="px-4 py-2 text-center">
                  <span className="text-xs text-gray-500">
                    +{tokens.data.totalTokensFound - tokens.data.allTokensSorted.length} tokens under $50
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="text-xs text-gray-500">No significant token holdings</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}