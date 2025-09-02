# Stock Recommender Website

A modern, responsive stock recommendation website built with React, TypeScript, and Node.js. This application provides AI-powered stock analysis and investment recommendations with a beautiful, intuitive user interface.

## Features

- **Stock Recommendations**: Get AI-powered buy, hold, and sell recommendations
- **Real-time Data**: View current stock prices, changes, and market data
- **Advanced Filtering**: Filter stocks by sector, recommendation type, and more
- **Detailed Analysis**: Click on any stock to see comprehensive analysis and rationale
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Axios** for API calls

### Backend
- **Node.js** with Express
- **CORS** for cross-origin requests
- **Mock Data** for demonstration (easily replaceable with real APIs)

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd stock-recommender
```

2. Install dependencies:
```bash
npm run install-all
```

3. Start the development server:
```bash
npm run dev
```

This will start both the backend server (port 5000) and the React development server (port 3000).

### Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start both backend and frontend in development mode
- `npm run server` - Start only the backend server
- `npm run client` - Start only the frontend development server
- `npm run build` - Build the React app for production

## API Endpoints

- `GET /api/stocks` - Get all stocks with optional filtering
- `GET /api/stocks/:symbol` - Get specific stock details
- `GET /api/recommendations` - Get top buy recommendations
- `GET /api/sectors` - Get all available sectors

## Project Structure

```
stock-recommender/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API service layer
│   │   ├── types/          # TypeScript type definitions
│   │   └── App.tsx         # Main application component
│   └── public/             # Static assets
├── server.js               # Express backend server
├── package.json            # Root package.json
└── README.md              # This file
```

## Features in Detail

### Stock Cards
- Current price and change indicators
- Volume and market cap information
- P/E ratio and sector classification
- Recommendation badge with confidence score
- Hover effects and smooth transitions

### Filtering System
- Filter by sector (Technology, Automotive, etc.)
- Filter by recommendation type (BUY, HOLD, SELL)
- Clear filters functionality
- Real-time filtering with loading states

### Stock Details Modal
- Comprehensive stock information
- Detailed recommendation rationale
- Professional layout with organized sections
- Responsive design for all screen sizes

### Responsive Design
- Mobile-first approach
- Grid layouts that adapt to screen size
- Touch-friendly interface elements
- Optimized for all devices

## Customization

### Adding Real Stock Data
Replace the mock data in `server.js` with real API calls to services like:
- Alpha Vantage
- Yahoo Finance API
- IEX Cloud
- Polygon.io

### Styling
The application uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Component styles in individual component files
- Global styles in `client/src/index.css`

### Recommendation Algorithm
The current implementation uses mock recommendations. You can enhance it by:
- Integrating with financial data APIs
- Implementing technical analysis algorithms
- Adding fundamental analysis metrics
- Incorporating machine learning models

## Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
Create a `.env` file in the root directory:
```
PORT=5000
NODE_ENV=production
REACT_APP_API_URL=http://localhost:5000/api
```

### Deploy to Heroku
1. Create a Heroku app
2. Set environment variables
3. Deploy using Git

### Deploy to Vercel/Netlify
1. Build the React app
2. Deploy the `client/build` folder
3. Deploy the backend separately

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.