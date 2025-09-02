const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock stock data
const mockStocks = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 175.43,
    change: 2.15,
    changePercent: 1.24,
    volume: 45678900,
    marketCap: 2750000000000,
    pe: 28.5,
    sector: 'Technology',
    recommendation: 'BUY',
    confidence: 85
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 378.85,
    change: -1.25,
    changePercent: -0.33,
    volume: 23456700,
    marketCap: 2810000000000,
    pe: 32.1,
    sector: 'Technology',
    recommendation: 'HOLD',
    confidence: 72
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 142.56,
    change: 3.45,
    changePercent: 2.48,
    volume: 34567800,
    marketCap: 1780000000000,
    pe: 25.8,
    sector: 'Technology',
    recommendation: 'BUY',
    confidence: 78
  },
  {
    symbol: 'TSLA',
    name: 'Tesla, Inc.',
    price: 248.42,
    change: -5.67,
    changePercent: -2.23,
    volume: 67890100,
    marketCap: 789000000000,
    pe: 45.2,
    sector: 'Automotive',
    recommendation: 'SELL',
    confidence: 65
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com, Inc.',
    price: 155.12,
    change: 1.89,
    changePercent: 1.23,
    volume: 45678900,
    marketCap: 1620000000000,
    pe: 52.3,
    sector: 'Consumer Discretionary',
    recommendation: 'HOLD',
    confidence: 70
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    price: 875.28,
    change: 12.45,
    changePercent: 1.44,
    volume: 56789000,
    marketCap: 2160000000000,
    pe: 65.4,
    sector: 'Technology',
    recommendation: 'BUY',
    confidence: 88
  }
];

// Routes
app.get('/api/stocks', (req, res) => {
  const { sector, recommendation, limit = 10 } = req.query;
  
  let filteredStocks = [...mockStocks];
  
  if (sector) {
    filteredStocks = filteredStocks.filter(stock => 
      stock.sector.toLowerCase() === sector.toLowerCase()
    );
  }
  
  if (recommendation) {
    filteredStocks = filteredStocks.filter(stock => 
      stock.recommendation.toLowerCase() === recommendation.toLowerCase()
    );
  }
  
  // Sort by confidence score (highest first)
  filteredStocks.sort((a, b) => b.confidence - a.confidence);
  
  res.json(filteredStocks.slice(0, parseInt(limit)));
});

app.get('/api/stocks/:symbol', (req, res) => {
  const { symbol } = req.params;
  const stock = mockStocks.find(s => s.symbol.toUpperCase() === symbol.toUpperCase());
  
  if (!stock) {
    return res.status(404).json({ error: 'Stock not found' });
  }
  
  res.json(stock);
});

app.get('/api/recommendations', (req, res) => {
  const buyRecommendations = mockStocks
    .filter(stock => stock.recommendation === 'BUY')
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 5);
  
  res.json(buyRecommendations);
});

app.get('/api/sectors', (req, res) => {
  const sectors = [...new Set(mockStocks.map(stock => stock.sector))];
  res.json(sectors);
});

// Serve static files from React app
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});