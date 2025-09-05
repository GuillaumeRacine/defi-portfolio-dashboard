interface TokenHolding {
  symbol: string;
  formattedAmount?: string;
  balance?: string;
  decimals?: number;
  name?: string;
}

interface TokenHoldingsProps {
  title: string;
  holdings: TokenHolding[];
  type: 'solana' | 'ethereum';
  isLoading?: boolean;
}

export default function TokenHoldings({ title, holdings, type, isLoading }: TokenHoldingsProps) {
  const formatEthereumAmount = (balance: string, decimals: number) => {
    const amount = parseFloat(balance) / Math.pow(10, decimals);
    if (amount === 0) return '0';
    if (amount < 0.0001) return '<0.0001';
    if (amount > 1000000) return `${(amount / 1000000).toFixed(2)}M`;
    if (amount > 1000) return `${(amount / 1000).toFixed(2)}K`;
    return amount.toFixed(4);
  };

  const filterLegitimateTokens = (tokens: TokenHolding[]) => {
    if (type === 'ethereum') {
      // Filter for legitimate tokens and exclude obvious spam
      const legitTokens = ['WBTC', 'USDC', 'stETH', 'CVX', 'aEthWETH', 'NXM', 'LPT', 'FIS', 'PNT', 'SAIL', 'LUNA', 'Cake', 'BREED', 'ENZF'];
      return tokens.filter(token => 
        legitTokens.includes(token.symbol) ||
        (token.symbol.length <= 10 && !token.symbol.includes('http') && !token.symbol.includes('Visit'))
      ).slice(0, 10);
    }
    return tokens;
  };

  const processedHoldings = filterLegitimateTokens(holdings || []);

  if (isLoading) {
    return (
      <div className="bg-gray-800/50 backdrop-blur rounded-xl border border-gray-700 p-6">
        <h3 className="text-lg font-bold mb-4">{title}</h3>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="animate-pulse">
              <div className="flex justify-between items-center py-2 px-3 bg-gray-700/30 rounded-lg">
                <div className="h-4 bg-gray-600 rounded w-16"></div>
                <div className="h-4 bg-gray-600 rounded w-20"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800/50 backdrop-blur rounded-xl border border-gray-700 p-6">
      <h3 className="text-lg font-bold mb-4 flex items-center justify-between">
        {title}
        <span className="text-sm font-normal text-gray-400">
          {processedHoldings.length} tokens
        </span>
      </h3>
      
      <div className="space-y-2 max-h-80 overflow-y-auto">
        {processedHoldings.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No holdings found</p>
          </div>
        ) : (
          processedHoldings.map((holding, idx) => {
            let displayAmount = '';
            let valueColor = 'text-gray-300';
            
            if (type === 'solana') {
              displayAmount = holding.formattedAmount || '0';
              if (holding.symbol === 'USDC' && parseFloat(displayAmount) > 10) {
                valueColor = 'text-green-400';
              } else if (holding.symbol === 'BONK' && parseFloat(displayAmount) > 50) {
                valueColor = 'text-yellow-400';
              } else if (holding.formattedAmount && !holding.formattedAmount.includes('<')) {
                valueColor = 'text-blue-400';
              }
            } else {
              displayAmount = formatEthereumAmount(holding.balance || '0', holding.decimals || 18);
              const amount = parseFloat(holding.balance || '0') / Math.pow(10, holding.decimals || 18);
              if (amount > 1) valueColor = 'text-blue-400';
              if (amount > 100) valueColor = 'text-green-400';
            }

            return (
              <div 
                key={idx} 
                className="flex justify-between items-center py-2 px-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex flex-col">
                  <span className="font-medium">{holding.symbol}</span>
                  {holding.name && holding.name !== holding.symbol && (
                    <span className="text-xs text-gray-500 truncate max-w-32">
                      {holding.name}
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <span className={`font-medium ${valueColor}`}>
                    {displayAmount}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
      
      {type === 'ethereum' && holdings.length > processedHoldings.length && (
        <div className="mt-3 text-xs text-gray-500 text-center">
          Showing {processedHoldings.length} of {holdings.length} tokens (spam filtered)
        </div>
      )}
    </div>
  );
}