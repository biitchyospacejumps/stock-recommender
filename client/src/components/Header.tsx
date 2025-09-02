import React from 'react';
import { TrendingUp, BarChart3 } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <BarChart3 className="w-8 h-8 mr-3" />
              <h1 className="text-2xl font-bold">Stock Recommender</h1>
            </div>
          </div>
          <div className="flex items-center">
            <TrendingUp className="w-6 h-6 mr-2" />
            <span className="text-sm font-medium">Smart Investment Decisions</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;