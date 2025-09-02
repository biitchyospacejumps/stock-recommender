import axios from 'axios';
import { Stock, StockFilters } from '../types/Stock';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const stockService = {
  async getStocks(filters?: StockFilters): Promise<Stock[]> {
    const params = new URLSearchParams();
    
    if (filters?.sector) params.append('sector', filters.sector);
    if (filters?.recommendation) params.append('recommendation', filters.recommendation);
    if (filters?.limit) params.append('limit', filters.limit.toString());
    
    const response = await api.get(`/stocks?${params.toString()}`);
    return response.data;
  },

  async getStock(symbol: string): Promise<Stock> {
    const response = await api.get(`/stocks/${symbol}`);
    return response.data;
  },

  async getRecommendations(): Promise<Stock[]> {
    const response = await api.get('/recommendations');
    return response.data;
  },

  async getSectors(): Promise<string[]> {
    const response = await api.get('/sectors');
    return response.data;
  }
};