import React from 'react';
import { Filter, X } from 'lucide-react';

interface StockFiltersProps {
  sectors: string[];
  selectedSector: string;
  selectedRecommendation: string;
  onSectorChange: (sector: string) => void;
  onRecommendationChange: (recommendation: string) => void;
  onClearFilters: () => void;
}

const StockFilters: React.FC<StockFiltersProps> = ({
  sectors,
  selectedSector,
  selectedRecommendation,
  onSectorChange,
  onRecommendationChange,
  onClearFilters
}) => {
  const recommendations = ['BUY', 'HOLD', 'SELL'];
  const hasActiveFilters = selectedSector || selectedRecommendation;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Filter className="w-5 h-5 text-gray-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-4 h-4 mr-1" />
            Clear filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sector
          </label>
          <select
            value={selectedSector}
            onChange={(e) => onSectorChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Sectors</option>
            {sectors.map((sector) => (
              <option key={sector} value={sector}>
                {sector}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Recommendation
          </label>
          <select
            value={selectedRecommendation}
            onChange={(e) => onRecommendationChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Recommendations</option>
            {recommendations.map((rec) => (
              <option key={rec} value={rec}>
                {rec}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default StockFilters;