interface PortfolioSummaryProps {
  data?: {
    totalValue: number;
    totalYield: number;
    yieldPercentage: number;
    pendingYield: number;
    lpPositions: {
      count: number;
      inRange: number;
    };
  };
}

export default function PortfolioSummary({ data }: PortfolioSummaryProps) {
  const defaultData = {
    totalValue: 102447.48,
    totalYield: 16948.41,
    yieldPercentage: 16.544,
    pendingYield: 969.33,
    lpPositions: {
      count: 3,
      inRange: 3,
    }
  };

  const portfolioData = data || defaultData;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700 glow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm">Total Value</p>
            <p className="text-3xl font-bold text-white">
              ${portfolioData.totalValue.toLocaleString()}
            </p>
          </div>
          <div className="text-green-400 text-3xl">💰</div>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm">Annual Yield</p>
            <p className="text-2xl font-bold text-green-400">
              ${portfolioData.totalYield.toLocaleString()}
            </p>
            <p className="text-green-300 text-sm">{portfolioData.yieldPercentage}% APY</p>
          </div>
          <div className="text-green-400 text-3xl">📈</div>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700 pulse-green">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm">Pending Yield</p>
            <p className="text-2xl font-bold text-yellow-400">
              ${portfolioData.pendingYield.toLocaleString()}
            </p>
          </div>
          <div className="text-yellow-400 text-3xl">⏳</div>
        </div>
      </div>

      <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm">Active Positions</p>
            <p className="text-2xl font-bold text-blue-400">
              {portfolioData.lpPositions.inRange}/{portfolioData.lpPositions.count}
            </p>
            <p className="text-green-300 text-sm">
              {portfolioData.lpPositions.inRange === portfolioData.lpPositions.count 
                ? 'All in range' 
                : 'Some out of range'
              }
            </p>
          </div>
          <div className="text-blue-400 text-3xl">🎯</div>
        </div>
      </div>
    </div>
  );
}