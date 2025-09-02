import React from 'react';
import { Stock } from '../types/Stock';
import { X, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StockModalProps {
  stock: Stock | null;
  isOpen: boolean;
  onClose: () => void;
}

const StockModal: React.FC<StockModalProps> = ({ stock, isOpen, onClose }) => {
  if (!isOpen || !stock) return null;

  const isPositive = stock.change >= 0;
  const isNegative = stock.change < 0;
  
  const formatPrice = (price: number) => `$${price.toFixed(2)}`;
  const formatChange = (change: number) => `${change >= 0 ? '+' : ''}${change.toFixed(2)}`;
  const formatChangePercent = (percent: number) => `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
  const formatVolume = (volume: number) => {
    if (volume >= 1000000) return `${(volume / 1000000).toFixed(1)}M`;
    if (volume >= 1000) return `${(volume / 1000).toFixed(1)}K`;
    return volume.toString();
  };
  const formatMarketCap = (cap: number) => {
    if (cap >= 1000000000000) return `$${(cap / 1000000000000).toFixed(1)}T`;
    if (cap >= 1000000000) return `$${(cap / 1000000000).toFixed(1)}B`;
    if (cap >= 1000000) return `$${(cap / 1000000000).toFixed(1)}M`;
    return `$${cap}`;
  };

  const getRecommendationColor = (recommendation: string) => {
    switch (recommendation) {
      case 'BUY': return 'text-green-600 bg-green-100';
      case 'SELL': return 'text-red-600 bg-red-100';
      case 'HOLD': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{stock.symbol}</h2>
            <p className="text-gray-600">{stock.name}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Current Price</span>
                  <span className="font-semibold text-2xl">{formatPrice(stock.price)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Change</span>
                  <div className={`flex items-center ${isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-gray-600'}`}>
                    {isPositive && <TrendingUp className="w-4 h-4 mr-1" />}
                    {isNegative && <TrendingDown className="w-4 h-4 mr-1" />}
                    {!isPositive && !isNegative && <Minus className="w-4 h-4 mr-1" />}
                    <span className="font-semibold">
                      {formatChange(stock.change)} ({formatChangePercent(stock.changePercent)})
                    </span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Volume</span>
                  <span className="font-semibold">{formatVolume(stock.volume)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Market Cap</span>
                  <span className="font-semibold">{formatMarketCap(stock.marketCap)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">P/E Ratio</span>
                  <span className="font-semibold">{stock.pe.toFixed(1)}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Analysis</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sector</span>
                  <span className="font-semibold">{stock.sector}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Recommendation</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getRecommendationColor(stock.recommendation)}`}>
                    {stock.recommendation}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Confidence</span>
                  <span className={`font-semibold ${getConfidenceColor(stock.confidence)}`}>
                    {stock.confidence}%
                  </span>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="text-md font-semibold text-gray-900 mb-2">Recommendation Rationale</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-700">
                    {stock.recommendation === 'BUY' && 
                      `Strong fundamentals and positive market sentiment suggest this stock is undervalued. The ${stock.confidence}% confidence rating indicates high conviction in this recommendation.`
                    }
                    {stock.recommendation === 'HOLD' && 
                      `Mixed signals suggest maintaining current position. Market conditions and company fundamentals are balanced, warranting a cautious approach with ${stock.confidence}% confidence.`
                    }
                    {stock.recommendation === 'SELL' && 
                      `Concerning trends and valuation metrics suggest this stock may be overvalued or facing headwinds. The ${stock.confidence}% confidence rating indicates moderate conviction in this recommendation.`
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockModal;