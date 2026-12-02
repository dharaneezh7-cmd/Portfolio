import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  Plus,
  RefreshCw,
  Search,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react';
import { api } from '../../services/api';

export interface StockQuote {
  symbol: string;
  displaySymbol: string;
  name: string;
  exchange: string;
  currency: string;
  price: number | null;
  change: number | null;
  percentChange: number | null;
  open: number | null;
  high: number | null;
  low: number | null;
  previousClose: number | null;
  volume: number | null;
  isMarketOpen: boolean;
  isSample?: boolean;
  datetime?: string | null;
  error?: string;
}

interface SearchResult {
  symbol: string;
  displaySymbol: string;
  name: string;
  exchange: string;
  type?: string;
}

interface StocksResponse {
  configured: boolean;
  cached?: boolean;
  message?: string;
  updatedAt?: string;
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
  stocks: StockQuote[];
}

const DEFAULT_SYMBOLS = [
  'RELIANCE',
  'TCS',
  'INFY',
  'HDFCBANK',
  'ICICIBANK',
  'SBIN',
  'BHARTIARTL',
  'ITC',
  'LT',
  'WIPRO',
  'SUNPHARMA',
  'MARUTI',
  'AXISBANK',
  'KOTAKBANK',
  'ASIANPAINT',
  'TITAN',
  'ULTRACEMCO',
  'BAJFINANCE',
];

const PAGE_SIZE = 6;

function formatPrice(value: number | null, currency = 'INR') {
  if (value === null || !Number.isFinite(value)) return '—';
  if (currency === 'INR') {
    return `₹${value.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  if (currency === 'USD') {
    return `$${value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `${currency} ${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

interface StockTickerGridProps {
  title?: string;
  subtitle?: string;
  showControls?: boolean;
}

export function StockTickerGrid({
  title = 'Live NSE Stock Watchlist',
  subtitle = 'Paginated Indian equity prices fetched from /api/stocks.',
  showControls = true,
}: StockTickerGridProps) {
  const reduceMotion = useReducedMotion();
  const [symbols, setSymbols] = useState<string[]>(DEFAULT_SYMBOLS);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(
    Math.ceil(DEFAULT_SYMBOLS.length / PAGE_SIZE)
  );
  const [total, setTotal] = useState<number>(DEFAULT_SYMBOLS.length);
  const [tickerInput, setTickerInput] = useState('');
  const [stocks, setStocks] = useState<StockQuote[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [autoLive, setAutoLive] = useState<boolean>(true);

  const filteredSymbols = useMemo(() => {
    const q = searchQuery.trim().toUpperCase();
    if (!q) return symbols;
    const localMatches = symbols.filter((sym) => sym.includes(q));
    return localMatches.length ? localMatches : symbols;
  }, [symbols, searchQuery]);

  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      return;
    }

    let active = true;
    const timer = window.setTimeout(() => {
      setSearching(true);
      api
        .get<{ results: SearchResult[] }>('/stocks/search', { params: { q } })
        .then((res) => {
          if (active) setSearchResults(res.data.results || []);
        })
        .catch(() => {
          if (active) setSearchResults([]);
        })
        .finally(() => {
          if (active) setSearching(false);
        });
    }, 280);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [searchQuery]);

  const selectSearchResult = (sym: string) => {
    const cleaned = sym.trim().toUpperCase();
    if (!cleaned) return;
    setSymbols((prev) => [cleaned, ...prev.filter((s) => s !== cleaned)]);
    setSearchQuery('');
    setSearchResults([]);
    setPage(1);
  };

  const applyResponse = useCallback((data: StocksResponse) => {
    setStocks(data.stocks || []);
    setStatusMessage(data.message || null);
    setUpdatedAt(data.updatedAt || null);
    if (typeof data.totalPages === 'number') setTotalPages(data.totalPages);
    if (typeof data.total === 'number') setTotal(data.total);
    if (typeof data.page === 'number') setPage(data.page);
  }, []);

  const applyFallback = useCallback((list: string[], currentPage: number) => {
    const computedTotalPages = Math.max(Math.ceil(list.length / PAGE_SIZE), 1);
    const safePage = Math.min(Math.max(currentPage, 1), computedTotalPages);
    const slice = list.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    setStatusMessage('Unable to reach backend /api/stocks. Ensure the backend server is running.');
    setTotal(list.length);
    setTotalPages(computedTotalPages);
    setStocks(
      slice.map((sym) => ({
        symbol: `${sym}:NSE`,
        displaySymbol: sym,
        name: sym,
        exchange: 'NSE',
        currency: 'INR',
        price: null,
        change: null,
        percentChange: null,
        open: null,
        high: null,
        low: null,
        previousClose: null,
        volume: null,
        isMarketOpen: false,
      }))
    );
  }, []);

  useEffect(() => {
    if (!filteredSymbols.length) {
      return;
    }

    if (autoLive) {
      const base = (api.defaults.baseURL || 'http://localhost:5000/api').replace(/\/+$/, '');
      const params = new URLSearchParams({
        symbols: filteredSymbols.join(','),
        page: String(page),
        limit: String(PAGE_SIZE),
      });
      const source = new EventSource(`${base}/stocks/stream?${params.toString()}`, {
        withCredentials: true,
      });

      const handleStocks = (event: MessageEvent<string>) => {
        try {
          const parsed = JSON.parse(event.data) as StocksResponse;
          applyResponse(parsed);
          setLoading(false);
        } catch {
          // Ignore malformed SSE payload
        }
      };

      source.addEventListener('stocks', handleStocks as EventListener);
      source.onerror = () => {
        setLoading(false);
        setStocks((prev) => {
          if (prev.length > 0) return prev;
          setStatusMessage('Unable to connect to live stock stream.');
          return prev;
        });
      };

      return () => {
        source.removeEventListener('stocks', handleStocks as EventListener);
        source.close();
      };
    }

    let active = true;
    api
      .get<StocksResponse>('/stocks', {
        params: { symbols: filteredSymbols.join(','), page, limit: PAGE_SIZE },
      })
      .then((res) => {
        if (active) applyResponse(res.data);
      })
      .catch(() => {
        if (active) applyFallback(filteredSymbols, page);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [autoLive, filteredSymbols, page, applyResponse, applyFallback]);

  const handleRefresh = async () => {
    if (!filteredSymbols.length) return;
    setRefreshing(true);
    try {
      const res = await api.get<StocksResponse>('/stocks', {
        params: {
          symbols: filteredSymbols.join(','),
          page,
          limit: PAGE_SIZE,
          refresh: 'true',
        },
      });
      applyResponse(res.data);
    } catch {
      applyFallback(filteredSymbols, page);
    } finally {
      setRefreshing(false);
    }
  };

  const handleAddTicker = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = tickerInput
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9.:-]/g, '')
      .split(':')[0];
    if (!cleaned) return;
    if (!symbols.includes(cleaned)) {
      setSymbols((prev) => [cleaned, ...prev]);
    }
    setPage(1);
    setTickerInput('');
  };

  const handleRemoveTicker = (displaySymbol: string) => {
    setSymbols((prev) => {
      const next = prev.filter((s) => s !== displaySymbol);
      const nextTotalPages = Math.max(Math.ceil(next.length / PAGE_SIZE), 1);
      if (page > nextTotalPages) setPage(nextTotalPages);
      return next;
    });
  };

  const cleanedSearch = searchQuery
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9.:-]/g, '')
    .split(':')[0];
  const visibleStocks = filteredSymbols.length === 0 ? [] : stocks;
  const visibleTotal = filteredSymbols.length === 0 ? 0 : total;
  const visibleTotalPages = filteredSymbols.length === 0 ? 1 : totalPages;
  const startIndex = visibleTotal === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const endIndex = Math.min(page * PAGE_SIZE, visibleTotal);

  return (
    <div className="w-full">
      <div className="flex flex-col gap-4 border-b border-white/[0.07] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.28em] text-[#E87A24]">
            NSE INDIA • MARKET FEED
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>
        </div>

        {showControls && (
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search
                size={14}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  if (!val.trim()) setSearchResults([]);
                  setPage(1);
                }}
                placeholder="Search any stock (e.g. TATA, AAPL)..."
                className="w-56 rounded-xl border border-white/10 bg-white/[0.04] py-2 pl-8 pr-8 text-xs text-white placeholder:text-slate-500 focus:border-[#E87A24]/50 focus:outline-none sm:w-64"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchResults([]);
                    setPage(1);
                  }}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X size={13} />
                </button>
              )}

              {searchQuery.trim() && (
                <div className="absolute left-0 top-full z-40 mt-2 max-h-72 w-72 overflow-y-auto rounded-xl border border-white/10 bg-[#111116]/95 p-1.5 shadow-2xl backdrop-blur-xl sm:w-80">
                  {searching ? (
                    <div className="px-3 py-2.5 text-xs text-slate-400">
                      Searching stocks...
                    </div>
                  ) : searchResults.length === 0 ? (
                    <div className="px-3 py-2.5 text-xs text-slate-400">
                      No matching stocks found for &ldquo;{searchQuery.trim()}&rdquo;.
                    </div>
                  ) : (
                    searchResults.map((item) => (
                      <button
                        key={`${item.symbol}-${item.exchange}`}
                        type="button"
                        onClick={() => selectSearchResult(item.symbol)}
                        className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left transition hover:bg-white/[0.06]"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white">
                            {item.displaySymbol}
                          </div>
                          <div className="truncate text-[11px] text-slate-400">{item.name}</div>
                        </div>
                        <span className="shrink-0 rounded-full border border-[#E87A24]/30 bg-[#E87A24]/10 px-2 py-0.5 text-[10px] font-semibold text-[#F7C79E]">
                          {item.exchange}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            <form onSubmit={handleAddTicker} className="flex items-center gap-2">
              <input
                type="text"
                value={tickerInput}
                onChange={(e) => setTickerInput(e.target.value)}
                placeholder="Add NSE symbol (e.g. ZOMATO)"
                className="w-48 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#E87A24]/50 focus:outline-none sm:w-56"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#E87A24] px-3.5 py-2 text-xs font-bold text-[#0A0A0C] transition hover:bg-[#F28C3C]"
              >
                <Plus size={14} /> Add
              </button>
            </form>

            <button
              type="button"
              onClick={() => setAutoLive((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                autoLive
                  ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300'
                  : 'border-white/10 bg-white/[0.04] text-slate-400 hover:border-white/25 hover:text-white'
              }`}
            >
              <span className="relative flex h-2 w-2">
                {autoLive && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    autoLive ? 'bg-emerald-400' : 'bg-slate-500'
                  }`}
                />
              </span>
              {autoLive ? 'Live' : 'Paused'}
            </button>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#E87A24]/45 hover:text-[#F7C79E] disabled:opacity-50"
            >
              <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
              Refresh
            </button>
          </div>
        )}
      </div>

      {statusMessage && (
        <div className="mt-5 rounded-2xl border border-[#E87A24]/30 bg-[#E87A24]/10 px-4 py-3 text-xs text-[#F7C79E] sm:text-sm">
          {statusMessage}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span className="inline-flex items-center gap-2">
          <Activity size={14} className="text-[#E87A24]" />
          Showing {startIndex}–{endIndex} of {visibleTotal} NSE stocks (Page {page} of{' '}
          {visibleTotalPages})
        </span>
        {updatedAt && <span>Updated: {new Date(updatedAt).toLocaleTimeString('en-IN')}</span>}
      </div>

      {loading && !visibleStocks.length && filteredSymbols.length > 0 ? (
        <div className="mt-8 text-sm text-slate-400">Loading NSE quotes...</div>
      ) : visibleStocks.length === 0 ? (
        searchQuery.trim() ? (
          <div className="mt-8 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-8 text-center">
            <p className="text-sm text-slate-300">
              No stocks matching &ldquo;{searchQuery.trim()}&rdquo; in your current watchlist.
            </p>
            {cleanedSearch && (
              <button
                type="button"
                onClick={() => {
                  setSymbols((prev) =>
                    prev.includes(cleanedSearch) ? prev : [cleanedSearch, ...prev]
                  );
                  setSearchQuery('');
                  setPage(1);
                }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#E87A24] px-4 py-2 text-xs font-bold text-[#0A0A0C] transition hover:bg-[#F28C3C]"
              >
                <Plus size={14} /> Add &amp; Track {cleanedSearch}
              </button>
            )}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-8 text-center text-sm text-slate-400">
            Waiting for live stock quotes...
          </div>
        )
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleStocks.map((stock, index) => {
            const isPositive = (stock.change ?? 0) >= 0;
            const hasPrice = stock.price !== null;

            return (
              <motion.article
                key={stock.symbol}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.3) }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-xl transition duration-300 hover:border-[#E87A24]/40 hover:bg-white/[0.04] hover:shadow-[0_0_35px_rgba(232,122,36,0.08)]"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-[#E87A24]/10 opacity-0 blur-2xl transition duration-300 group-hover:opacity-100" />

                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.22em] text-[#E87A24]">
                        {stock.exchange} • {stock.currency}
                        {stock.isSample ? ' • SAMPLE' : ''}
                      </span>
                      <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-white">
                        {stock.displaySymbol}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">{stock.name}</p>
                    </div>

                    {showControls && symbols.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveTicker(stock.displaySymbol)}
                        aria-label={`Remove ${stock.displaySymbol}`}
                        className="rounded-lg border border-white/10 p-1.5 text-slate-500 transition hover:border-white/25 hover:text-white"
                      >
                        <X size={13} />
                      </button>
                    )}
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-3">
                    <p className="text-2xl font-extrabold tabular-nums tracking-tight text-white sm:text-3xl">
                      {formatPrice(stock.price, stock.currency)}
                    </p>

                    {hasPrice && stock.change !== null && stock.percentChange !== null && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                          isPositive
                            ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                            : 'border-rose-400/30 bg-rose-400/10 text-rose-300'
                        }`}
                      >
                        {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                        {isPositive ? '+' : ''}
                        {stock.change.toFixed(2)} ({isPositive ? '+' : ''}
                        {stock.percentChange.toFixed(2)}%)
                      </span>
                    )}
                  </div>

                  {stock.error && <p className="mt-2 text-xs text-rose-300/90">{stock.error}</p>}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-2 border-t border-white/[0.07] pt-4 text-xs">
                  <div className="rounded-xl border border-white/[0.06] bg-black/25 px-3 py-2">
                    <span className="block text-[10px] text-slate-500">OPEN</span>
                    <span className="font-semibold text-slate-200">
                      {formatPrice(stock.open, stock.currency)}
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-black/25 px-3 py-2">
                    <span className="block text-[10px] text-slate-500">PREV CLOSE</span>
                    <span className="font-semibold text-slate-200">
                      {formatPrice(stock.previousClose, stock.currency)}
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-black/25 px-3 py-2">
                    <span className="block text-[10px] text-slate-500">DAY HIGH</span>
                    <span className="font-semibold text-slate-200">
                      {formatPrice(stock.high, stock.currency)}
                    </span>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-black/25 px-3 py-2">
                    <span className="block text-[10px] text-slate-500">DAY LOW</span>
                    <span className="font-semibold text-slate-200">
                      {formatPrice(stock.low, stock.currency)}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {visibleTotalPages > 1 && (
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-6">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#E87A24]/45 hover:text-[#F7C79E] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={15} />
            Previous
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {Array.from({ length: visibleTotalPages }, (_, idx) => idx + 1).map((pageNum) => {
              const active = pageNum === page;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setPage(pageNum)}
                  aria-current={active ? 'page' : undefined}
                  className={`h-9 min-w-[36px] rounded-xl border px-3 text-xs font-bold transition ${
                    active
                      ? 'border-[#E87A24]/70 bg-[#E87A24] text-[#0A0A0C] shadow-[0_0_20px_rgba(232,122,36,0.25)]'
                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-[#E87A24]/40 hover:text-white'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPage((p) => Math.min(visibleTotalPages, p + 1))}
            disabled={page >= visibleTotalPages}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#E87A24]/45 hover:text-[#F7C79E] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
            <ChevronRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}

export default StockTickerGrid;
