import React from 'react';
import { Stock } from '../types/Stock';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StockCardProps {
  stock: Stock;
  onClick?: () => void;
}

const StockCard: React.FC<StockCardProps> = ({ stock, onClick }) => {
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
    if (cap >= 1000000) return `$${(cap / 1000000).toFixed(1)}M`;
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
    <div 
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 cursor-pointer border border-gray-200"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{stock.symbol}</h3>
          <p className="text-sm text-gray-600 truncate max-w-48">{stock.name}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">{formatPrice(stock.price)}</p>
          <div className={`flex items-center text-sm ${isPositive ? 'text-green-600' : isNegative ? 'text-red-600' : 'text-gray-600'}`}>
            {isPositive && <TrendingUp className="w-4 h-4 mr-1" />}
            {isNegative && <TrendingDown className="w-4 h-4 mr-1" />}
            {!isPositive && !isNegative && <Minus className="w-4 h-4 mr-1" />}
            <span>{formatChange(stock.change)} ({formatChangePercent(stock.changePercent)})</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <p className="text-gray-500">Volume</p>
          <p className="font-semibold">{formatVolume(stock.volume)}</p>
        </div>
        <div>
          <p className="text-gray-500">Market Cap</p>
          <p className="font-semibold">{formatMarketCap(stock.marketCap)}</p>
        </div>
        <div>
          <p className="text-gray-500">P/E Ratio</p>
          <p className="font-semibold">{stock.pe.toFixed(1)}</p>
        </div>
        <div>
          <p className="text-gray-500">Sector</p>
          <p className="font-semibold">{stock.sector}</p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRecommendationColor(stock.recommendation)}`}>
          {stock.recommendation}
        </span>
        <div className="text-right">
          <p className="text-xs text-gray-500">Confidence</p>
          <p className={`text-sm font-semibold ${getConfidenceColor(stock.confidence)}`}>
            {stock.confidence}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default StockCard;