import React, { useState, useEffect } from 'react';
import { Stock, StockFilters } from './types/Stock';
import { stockService } from './services/stockService';
import Header from './components/Header';
import StockCard from './components/StockCard';
import StockFilters as StockFiltersComponent from './components/StockFilters';
import StockModal from './components/StockModal';
import LoadingSpinner from './components/LoadingSpinner';
import { AlertCircle } from 'lucide-react';

function App() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [sectors, setSectors] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState<StockFilters>({});

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    loadStocks();
  }, [filters]);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const [stocksData, sectorsData] = await Promise.all([
        stockService.getStocks(),
        stockService.getSectors()
      ]);
      setStocks(stocksData);
      setSectors(sectorsData);
    } catch (err) {
      setError('Failed to load stock data. Please try again later.');
      console.error('Error loading initial data:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadStocks = async () => {
    try {
      setLoading(true);
      const stocksData = await stockService.getStocks(filters);
      setStocks(stocksData);
    } catch (err) {
      setError('Failed to load stocks. Please try again later.');
      console.error('Error loading stocks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSectorChange = (sector: string) => {
    setFilters(prev => ({ ...prev, sector: sector || undefined }));
  };

  const handleRecommendationChange = (recommendation: string) => {
    setFilters(prev => ({ ...prev, recommendation: recommendation || undefined }));
  };

  const handleClearFilters = () => {
    setFilters({});
  };

  const handleStockClick = (stock: Stock) => {
    setSelectedStock(stock);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStock(null);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-center">
              <AlertCircle className="w-6 h-6 text-red-600 mr-3" />
              <div>
                <h3 className="text-lg font-semibold text-red-800">Error</h3>
                <p className="text-red-700">{error}</p>
                <button
                  onClick={loadInitialData}
                  className="mt-3 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Stock Recommendations</h2>
          <p className="text-gray-600">
            Discover investment opportunities with our AI-powered stock analysis and recommendations.
          </p>
        </div>

        <StockFiltersComponent
          sectors={sectors}
          selectedSector={filters.sector || ''}
          selectedRecommendation={filters.recommendation || ''}
          onSectorChange={handleSectorChange}
          onRecommendationChange={handleRecommendationChange}
          onClearFilters={handleClearFilters}
        />

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stocks.map((stock) => (
              <StockCard
                key={stock.symbol}
                stock={stock}
                onClick={() => handleStockClick(stock)}
              />
            ))}
          </div>
        )}

        {!loading && stocks.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <AlertCircle className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No stocks found</h3>
            <p className="text-gray-600">
              Try adjusting your filters to see more results.
            </p>
          </div>
        )}
      </main>

      <StockModal
        stock={selectedStock}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;