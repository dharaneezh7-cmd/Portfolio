import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { Pencil, Plus, Trash2, TrendingDown, TrendingUp } from 'lucide-react';
import {
  createResource,
  deleteResource,
  getResource,
  updateResource,
} from '../../services/adminService';
import { api } from '../../services/api';
import type { StockQuote } from './StockTickerGrid';

interface HoldingItem {
  _id: string;
  symbol: string;
  buyPrice: number;
  quantity: number;
  notes?: string;
}

interface StreamPayload {
  updatedAt?: string;
  stocks: StockQuote[];
}

function formatInr(value: number | null) {
  if (value === null || !Number.isFinite(value)) return '—';
  return `₹${value.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

interface OwnedStocksPanelProps {
  readOnly?: boolean;
}

export function OwnedStocksPanel({ readOnly = false }: OwnedStocksPanelProps) {
  const [holdings, setHoldings] = useState<HoldingItem[]>([]);
  const [liveMap, setLiveMap] = useState<Record<string, StockQuote>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [symbol, setSymbol] = useState('');
  const [buyPrice, setBuyPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [notes, setNotes] = useState('');

  const loadHoldings = useCallback(async () => {
    try {
      const items = await getResource('holdings');
      setHoldings((items as HoldingItem[]) || []);
      setError(null);
    } catch {
      setError('Failed to load owned stocks.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    getResource('holdings')
      .then((items) => {
        if (active) {
          setHoldings((items as HoldingItem[]) || []);
          setError(null);
        }
      })
      .catch(() => {
        if (active) setError('Failed to load owned stocks.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const uniqueSymbols = useMemo(
    () =>
      Array.from(
        new Set(holdings.map((h) => h.symbol.trim().toUpperCase()).filter(Boolean))
      ).slice(0, 12),
    [holdings]
  );

  useEffect(() => {
    if (!uniqueSymbols.length) {
      return;
    }

    const base = (api.defaults.baseURL || 'http://localhost:5000/api').replace(/\/+$/, '');
    const params = new URLSearchParams({
      symbols: uniqueSymbols.join(','),
      page: '1',
      limit: String(uniqueSymbols.length),
    });

    const source = new EventSource(`${base}/stocks/stream?${params.toString()}`, {
      withCredentials: true,
    });

    const onStocks = (event: MessageEvent<string>) => {
      try {
        const parsed = JSON.parse(event.data) as StreamPayload;
        const nextMap: Record<string, StockQuote> = {};
        for (const stock of parsed.stocks || []) {
          nextMap[stock.displaySymbol.toUpperCase()] = stock;
        }
        setLiveMap((prev) => ({ ...prev, ...nextMap }));
      } catch {
        // Ignore malformed SSE payload
      }
    };

    source.addEventListener('stocks', onStocks as EventListener);
    return () => {
      source.removeEventListener('stocks', onStocks as EventListener);
      source.close();
    };
  }, [uniqueSymbols]);

  const resetForm = () => {
    setEditingId(null);
    setSymbol('');
    setBuyPrice('');
    setQuantity('');
    setNotes('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanedSymbol = symbol
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9.:-]/g, '')
      .split(':')[0];
    const parsedPrice = Number.parseFloat(buyPrice);
    const parsedQty = Number.parseFloat(quantity);

    if (!cleanedSymbol || !Number.isFinite(parsedPrice) || parsedPrice < 0 || !Number.isFinite(parsedQty) || parsedQty <= 0) {
      setError('Enter a valid NSE symbol, buy price, and quantity.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const payload = {
        symbol: cleanedSymbol,
        buyPrice: parsedPrice,
        quantity: parsedQty,
        notes: notes.trim(),
      };
      if (editingId) {
        await updateResource('holdings', editingId, payload);
      } else {
        await createResource('holdings', payload);
      }
      resetForm();
      await loadHoldings();
    } catch {
      setError('Failed to save stock holding.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item: HoldingItem) => {
    setEditingId(item._id);
    setSymbol(item.symbol);
    setBuyPrice(String(item.buyPrice));
    setQuantity(String(item.quantity));
    setNotes(item.notes || '');
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteResource('holdings', id);
      if (editingId === id) resetForm();
      await loadHoldings();
    } catch {
      setError('Failed to delete holding.');
    }
  };

  const totals = useMemo(() => {
    let totalInvested = 0;
    let totalCurrent = 0;
    let hasAllLive = holdings.length > 0;

    for (const h of holdings) {
      const invested = h.buyPrice * h.quantity;
      totalInvested += invested;
      const livePrice = liveMap[h.symbol.toUpperCase()]?.price ?? null;
      if (livePrice !== null) {
        totalCurrent += livePrice * h.quantity;
      } else {
        hasAllLive = false;
        totalCurrent += invested;
      }
    }

    const totalProfit = hasAllLive ? totalCurrent - totalInvested : null;
    const totalProfitPercent =
      totalProfit !== null && totalInvested > 0 ? (totalProfit / totalInvested) * 100 : null;

    return {
      totalInvested,
      totalCurrent: hasAllLive ? totalCurrent : null,
      totalProfit,
      totalProfitPercent,
    };
  }, [holdings, liveMap]);

  const totalPositive = (totals.totalProfit ?? 0) >= 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">Owned Stocks &amp; Live P&amp;L</h2>
          <p className="mt-1 text-xs text-slate-400">
            Add your NSE stock holdings with buy price and quantity to calculate real-time profit/loss from the live API stream.
          </p>
        </div>
        {holdings.length > 0 && (
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Live P&amp;L
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-black/25 p-4">
          <div className="text-[11px] uppercase tracking-wider text-slate-500">Total Invested</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-white">
            {formatInr(totals.totalInvested)}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-black/25 p-4">
          <div className="text-[11px] uppercase tracking-wider text-slate-500">Current Value</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-white">
            {formatInr(totals.totalCurrent)}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-black/25 p-4">
          <div className="text-[11px] uppercase tracking-wider text-slate-500">Total Profit / Loss</div>
          <div
            className={`mt-1 flex items-baseline gap-2 text-2xl font-bold tabular-nums ${
              totals.totalProfit === null
                ? 'text-slate-300'
                : totalPositive
                  ? 'text-emerald-400'
                  : 'text-rose-400'
            }`}
          >
            <span>
              {totals.totalProfit !== null && totalPositive ? '+' : ''}
              {formatInr(totals.totalProfit)}
            </span>
            {totals.totalProfitPercent !== null && (
              <span className="text-xs font-semibold">
                ({totalPositive ? '+' : ''}
                {totals.totalProfitPercent.toFixed(2)}%)
              </span>
            )}
          </div>
        </div>
      </div>

      {!readOnly && (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-black/20 p-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          <input
            type="text"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            placeholder="Symbol (e.g. RELIANCE)"
            required
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#E87A24]/50 focus:outline-none"
          />
          <input
            type="number"
            step="any"
            min="0"
            value={buyPrice}
            onChange={(e) => setBuyPrice(e.target.value)}
            placeholder="Buy Price (₹)"
            required
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#E87A24]/50 focus:outline-none"
          />
          <input
            type="number"
            step="any"
            min="0.0001"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="Quantity"
            required
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#E87A24]/50 focus:outline-none"
          />
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Notes (optional)"
            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#E87A24]/50 focus:outline-none"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#E87A24] px-4 py-2 text-sm font-bold text-[#0A0A0C] transition hover:bg-[#F28C3C] disabled:opacity-50"
            >
              <Plus size={15} />
              {editingId ? 'Update' : 'Add Stock'}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 hover:bg-white/5"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {error && (
        <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-slate-400">Loading holdings...</p>
      ) : holdings.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 p-6 text-center text-sm text-slate-400">
          No owned stocks added yet. Enter a symbol, buy price, and quantity above to track live profit.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {holdings.map((item) => {
            const live = liveMap[item.symbol.toUpperCase()];
            const livePrice = live?.price ?? null;
            const invested = item.buyPrice * item.quantity;
            const currentValue = livePrice !== null ? livePrice * item.quantity : null;
            const profit = currentValue !== null ? currentValue - invested : null;
            const profitPct = profit !== null && invested > 0 ? (profit / invested) * 100 : null;
            const isPositive = (profit ?? 0) >= 0;

            return (
              <div
                key={item._id}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-black/25 p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-semibold tracking-[0.2em] text-[#E87A24]">
                      NSE • QTY {item.quantity}
                    </div>
                    <h3 className="mt-1 text-lg font-bold text-white">{item.symbol}</h3>
                    {live?.name && (
                      <p className="text-xs text-slate-400">{live.name}</p>
                    )}
                    {item.notes && (
                      <p className="mt-1 text-xs text-slate-500">{item.notes}</p>
                    )}
                  </div>

                  {!readOnly && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                        aria-label={`Edit ${item.symbol}`}
                        className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:border-[#E87A24]/40 hover:text-white"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        aria-label={`Delete ${item.symbol}`}
                        className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:border-rose-400/40 hover:text-rose-300"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                    <span className="block text-[10px] text-slate-500">BUY PRICE</span>
                    <span className="font-semibold tabular-nums text-slate-200">
                      {formatInr(item.buyPrice)}
                    </span>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                    <span className="block text-[10px] text-slate-500">LIVE PRICE</span>
                    <span className="font-semibold tabular-nums text-white">
                      {formatInr(livePrice)}
                    </span>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                    <span className="block text-[10px] text-slate-500">INVESTED</span>
                    <span className="font-semibold tabular-nums text-slate-200">
                      {formatInr(invested)}
                    </span>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                    <span className="block text-[10px] text-slate-500">CURRENT VALUE</span>
                    <span className="font-semibold tabular-nums text-slate-200">
                      {formatInr(currentValue)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-xs text-slate-400">Profit / Loss</span>
                  {profit !== null && profitPct !== null ? (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold tabular-nums ${
                        isPositive
                          ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                          : 'border-rose-400/30 bg-rose-400/10 text-rose-300'
                      }`}
                    >
                      {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {isPositive ? '+' : ''}
                      {formatInr(profit)} ({isPositive ? '+' : ''}
                      {profitPct.toFixed(2)}%)
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500">Waiting for live quote...</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default OwnedStocksPanel;
