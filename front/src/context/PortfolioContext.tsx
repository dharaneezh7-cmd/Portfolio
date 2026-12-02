import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { fetchPortfolio } from '../services/portfolioService';
import type { PortfolioData } from '../types/portfolio';

interface PortfolioContextValue {
  data: PortfolioData | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | undefined>(undefined);

const empty: PortfolioData = {
  profile: null,
  about: [],
  skills: [],
  experience: [],
  projects: [],
  education: [],
  achievements: [],
  socialLinks: [],
  contact: null,
  sections: [],
  customPages: [],
  customPageItems: [],
};

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchPortfolio();
      setData(result);
    } catch (err: unknown) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to connect to backend. Showing sample data.';
      setError(message);
      setData((prev) => prev ?? empty);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const value = useMemo(() => ({ data, loading, error, refresh: load }), [data, loading, error]);

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
};

export const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
};
