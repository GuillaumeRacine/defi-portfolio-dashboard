interface Position {
  pool: string;
  protocol?: string;
  liquidity: string;
  currentPrice: number;
  priceLower: number;
  priceUpper: number;
  inRange: boolean;
  rangePercent: string;
  fee: number;
  pendingFees?: Record<string, string>;
  metrics?: {
    healthScore: number;
    status: string;
    impermanentLoss: string;
  };
}

export default function LPPositionCard({ position }: { position: Position }) {
  const rangePercentNum = parseFloat(position.rangePercent);
  
  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getRangePosition = () => {
    const belowCurrent = ((position.currentPrice - position.priceLower) / position.currentPrice * 100).toFixed(1);
    const aboveCurrent = ((position.priceUpper - position.currentPrice) / position.currentPrice * 100).toFixed(1);
    return { belowCurrent, aboveCurrent };
  };

  const { belowCurrent, aboveCurrent } = getRangePosition();

  return (
    <div className="bg-gray-700/30 rounded-lg p-6 border border-gray-600 hover:border-gray-500 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-lg">{position.pool}</h3>
          <div className="flex items-center gap-2">
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              position.protocol === 'Raydium' 
                ? 'bg-purple-600/20 text-purple-400' 
                : 'bg-blue-600/20 text-blue-400'
            }`}>
              {position.protocol || 'Orca'}
            </span>
            <p className="text-sm text-gray-400">Fee: {position.fee}%</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          position.inRange 
            ? 'bg-green-600 text-green-100' 
            : 'bg-red-600 text-red-100'
        }`}>
          {position.inRange ? '🟢 IN RANGE' : '🔴 OUT OF RANGE'}
        </span>
      </div>

      <div className="space-y-4">
        <div className="text-center">
          <p className="text-2xl font-bold">${parseFloat(position.liquidity).toLocaleString()}</p>
          <p className="text-sm text-gray-400">Liquidity</p>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Price Range:</span>
            <span>{position.priceLower.toLocaleString()} - {position.priceUpper.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Current Price:</span>
            <span className="font-medium">{position.currentPrice.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">Range Coverage:</span>
            <span className="text-gray-300">-{belowCurrent}% / +{aboveCurrent}%</span>
          </div>
        </div>

        {/* Range Visualization */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>MIN</span>
            <span>{position.rangePercent}% from bottom</span>
            <span>MAX</span>
          </div>
          <div className="w-full bg-gray-600 rounded-full h-3 relative overflow-hidden">
            <div className="bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 h-3 rounded-full relative">
              <div 
                className="absolute w-4 h-4 bg-white rounded-full border-2 border-gray-800 transform -translate-y-0.5 shadow-lg"
                style={{ left: `calc(${rangePercentNum}% - 8px)` }}
              />
            </div>
          </div>
        </div>

        {/* Health Score */}
        {position.metrics && (
          <div className="pt-3 border-t border-gray-600">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">Health Score:</span>
              <span className={`text-sm font-medium ${getHealthColor(position.metrics.healthScore)}`}>
                {position.metrics.healthScore}/100
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-400">IL:</span>
              <span className="text-sm text-gray-300">{position.metrics.impermanentLoss}</span>
            </div>
          </div>
        )}

        {/* Pending Fees */}
        {position.pendingFees && (
          <div className="pt-3 border-t border-gray-600">
            <p className="text-sm text-gray-400 mb-2">Pending Fees:</p>
            <div className="space-y-1">
              {Object.entries(position.pendingFees).map(([token, amount]) => (
                <div key={token} className="flex justify-between text-xs">
                  <span className="text-gray-500">{token}:</span>
                  <span className="text-yellow-400 font-medium">{amount}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}