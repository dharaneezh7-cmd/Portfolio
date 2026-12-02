import api from './api';
import type { PortfolioData } from '../types/portfolio';

export const fetchPortfolio = async (): Promise<PortfolioData> => {
  const { data } = await api.get('/portfolio');
  return data.data as PortfolioData;
};
