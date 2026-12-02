const DEFAULT_NSE_SYMBOLS = [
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

const CACHE_TTL_MS = 1000;
const quoteCache = new Map();
const inFlightRequests = new Map();
const lastKnownQuotes = new Map();

function normalizeTicker(raw) {
  return String(raw || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9.:-]/g, '');
}

function formatTwelveDataQuote(symbolKey, quote) {
  if (!quote || quote.status === 'error' || quote.code) {
    return {
      symbol: symbolKey,
      displaySymbol: symbolKey.split(':')[0],
      name: symbolKey.split(':')[0],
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
      error: quote?.message || 'Quote unavailable',
    };
  }

  const price = Number.parseFloat(quote.close ?? quote.price);
  const change = Number.parseFloat(quote.change);
  const percentChange = Number.parseFloat(quote.percent_change);

  return {
    symbol: quote.symbol ? `${quote.symbol}:${quote.exchange || 'NSE'}` : symbolKey,
    displaySymbol: quote.symbol || symbolKey.split(':')[0],
    name: quote.name || quote.symbol || symbolKey.split(':')[0],
    exchange: quote.exchange || 'NSE',
    currency: quote.currency || 'INR',
    price: Number.isFinite(price) ? price : null,
    change: Number.isFinite(change) ? change : null,
    percentChange: Number.isFinite(percentChange) ? percentChange : null,
    open: Number.isFinite(Number.parseFloat(quote.open)) ? Number.parseFloat(quote.open) : null,
    high: Number.isFinite(Number.parseFloat(quote.high)) ? Number.parseFloat(quote.high) : null,
    low: Number.isFinite(Number.parseFloat(quote.low)) ? Number.parseFloat(quote.low) : null,
    previousClose: Number.isFinite(Number.parseFloat(quote.previous_close))
      ? Number.parseFloat(quote.previous_close)
      : null,
    volume: Number.isFinite(Number.parseInt(quote.volume, 10))
      ? Number.parseInt(quote.volume, 10)
      : null,
    isMarketOpen: Boolean(quote.is_market_open),
    datetime: quote.datetime || null,
  };
}

async function fetchYahooChart(yahooSymbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
    yahooSymbol
  )}?interval=1d&range=1d`;

  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0',
      Accept: 'application/json',
    },
  });
  const payload = await response.json();
  return { response, payload, result: payload?.chart?.result?.[0] };
}

async function fetchYahooNseQuote(ticker) {
  const cleanTicker = ticker.split(':')[0];
  const hasSuffix = /\.[A-Z]+$/i.test(cleanTicker);

  try {
    let resolvedSymbol = hasSuffix ? cleanTicker : `${cleanTicker}.NS`;
    let { response, payload, result } = await fetchYahooChart(resolvedSymbol);

    if ((!response.ok || !result?.meta) && !hasSuffix) {
      const globalTry = await fetchYahooChart(cleanTicker);
      if (globalTry.response.ok && globalTry.result?.meta) {
        resolvedSymbol = cleanTicker;
        response = globalTry.response;
        payload = globalTry.payload;
        result = globalTry.result;
      }
    }

    const meta = result?.meta;

    if (!response.ok || !meta) {
      return {
        symbol: ticker,
        displaySymbol: cleanTicker,
        name: cleanTicker,
        exchange: hasSuffix ? 'MARKET' : 'NSE',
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
        error: payload?.chart?.error?.description || 'Symbol not found',
      };
    }

    const quoteIndicator = result?.indicators?.quote?.[0];
    const openArr = quoteIndicator?.open || [];
    const firstOpen = openArr.find((v) => typeof v === 'number' && Number.isFinite(v));

    const price = Number(meta.regularMarketPrice);
    const previousClose = Number(meta.chartPreviousClose ?? meta.previousClose);
    const hasPrice = Number.isFinite(price);
    const hasPrev = Number.isFinite(previousClose) && previousClose > 0;
    const change = hasPrice && hasPrev ? Number((price - previousClose).toFixed(2)) : null;
    const percentChange =
      change !== null && hasPrev ? Number(((change / previousClose) * 100).toFixed(2)) : null;

    const exchangeLabel =
      meta.exchangeName === 'NSI'
        ? 'NSE'
        : meta.exchangeName === 'BSE'
          ? 'BSE'
          : meta.exchangeName || (resolvedSymbol.endsWith('.NS') ? 'NSE' : 'MARKET');

    const priceObj = {
      symbol: ticker,
      displaySymbol: cleanTicker.replace(/\.(NS|BO)$/i, ''),
      name: meta.shortName || meta.longName || cleanTicker,
      exchange: exchangeLabel,
      currency: meta.currency || 'INR',
      price: hasPrice ? price : null,
      change,
      percentChange,
      open: Number.isFinite(firstOpen) ? Number(firstOpen.toFixed(2)) : null,
      high: Number.isFinite(meta.regularMarketDayHigh) ? meta.regularMarketDayHigh : null,
      low: Number.isFinite(meta.regularMarketDayLow) ? meta.regularMarketDayLow : null,
      previousClose: hasPrev ? previousClose : null,
      volume: Number.isFinite(meta.regularMarketVolume) ? meta.regularMarketVolume : null,
      isMarketOpen: meta.marketState === 'REGULAR',
      datetime: meta.regularMarketTime
        ? new Date(meta.regularMarketTime * 1000).toISOString()
        : null,
    };
    if (priceObj.price !== null) {
      lastKnownQuotes.set(ticker, priceObj);
    }
    return priceObj;
  } catch {
    const fallback = lastKnownQuotes.get(ticker);
    if (fallback) return fallback;
    return {
      symbol: ticker,
      displaySymbol: cleanTicker,
      name: cleanTicker,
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
      error: 'Failed to fetch live quote',
    };
  }
}

function parseStockQuery(req) {
  const apiKey = process.env.TWELVE_DATA_API_KEY?.trim();
  const rawList = req.query.symbols
    ? String(req.query.symbols)
        .split(',')
        .map(normalizeTicker)
        .filter(Boolean)
    : DEFAULT_NSE_SYMBOLS;

  const allSymbols = Array.from(new Set(rawList));
  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 6, 1), 12);
  const total = allSymbols.length;
  const totalPages = Math.max(Math.ceil(total / limit), 1);
  const page = Math.min(Math.max(Number.parseInt(req.query.page, 10) || 1, 1), totalPages);
  const start = (page - 1) * limit;
  const pageTickers = allSymbols.slice(start, start + limit);

  return { apiKey, pageTickers, page, limit, total, totalPages };
}

async function resolvePageStocks({ apiKey, pageTickers, forceRefresh = false }) {
  const cacheKey = `${apiKey ? 'td' : 'yf'}:${pageTickers.join(',')}`;
  const cached = quoteCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS && !forceRefresh) {
    return {
      source: cached.source,
      cached: true,
      updatedAt: cached.updatedAt,
      stocks: cached.stocks,
    };
  }

  let pending = inFlightRequests.get(cacheKey);
  if (!pending) {
    pending = (async () => {
      if (apiKey) {
        const tdSymbols = pageTickers.map((t) => {
          if (t.includes(':')) return t;
          if (t.endsWith('.NS')) return `${t.replace(/\.NS$/i, '')}:NSE`;
          if (t.endsWith('.BO')) return `${t.replace(/\.BO$/i, '')}:BSE`;
          return `${t}:NSE`;
        });
        const tdParam = tdSymbols.join(',');
        const url = `https://api.twelvedata.com/quote?symbol=${encodeURIComponent(
          tdParam
        )}&apikey=${encodeURIComponent(apiKey)}`;

        const response = await fetch(url);
        const payload = await response.json();

        if (!response.ok || (payload.status === 'error' && !payload[tdParam])) {
          throw new Error(payload.message || 'Failed to fetch quotes from Twelve Data.');
        }

        const stocks =
          tdSymbols.length === 1
            ? [formatTwelveDataQuote(tdSymbols[0], payload)]
            : tdSymbols.map((sym) =>
                formatTwelveDataQuote(sym, payload[sym] || payload[sym.split(':')[0]])
              );

        return { source: 'Twelve Data (NSE)', stocks };
      }

      const stocks = await Promise.all(pageTickers.map(fetchYahooNseQuote));
      return { source: 'Yahoo Finance (Live NSE)', stocks };
    })().finally(() => {
      inFlightRequests.delete(cacheKey);
    });

    inFlightRequests.set(cacheKey, pending);
  }

  const { source, stocks } = await pending;
  const updatedAt = new Date().toISOString();
  quoteCache.set(cacheKey, { timestamp: Date.now(), updatedAt, source, stocks });

  return { source, cached: false, updatedAt, stocks };
}

export async function getIndianStocks(req, res, next) {
  try {
    const { apiKey, pageTickers, page, limit, total, totalPages } = parseStockQuery(req);
    const result = await resolvePageStocks({
      apiKey,
      pageTickers,
      forceRefresh: req.query.refresh === 'true',
    });

    return res.json({
      configured: true,
      ...result,
      page,
      limit,
      total,
      totalPages,
    });
  } catch (err) {
    return next(err);
  }
}

export async function streamIndianStocks(req, res) {
  const { apiKey, pageTickers, page, limit, total, totalPages } = parseStockQuery(req);

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  if (typeof res.flushHeaders === 'function') {
    res.flushHeaders();
  }

  let closed = false;
  let pushing = false;

  const pushSnapshot = async (forceRefresh) => {
    if (closed || pushing) return;
    pushing = true;
    try {
      const result = await resolvePageStocks({ apiKey, pageTickers, forceRefresh });
      if (!closed) {
        res.write(
          `event: stocks\ndata: ${JSON.stringify({
            configured: true,
            ...result,
            page,
            limit,
            total,
            totalPages,
          })}\n\n`
        );
      }
    } catch (err) {
      if (!closed) {
        res.write(
          `event: error\ndata: ${JSON.stringify({
            message: err?.message || 'Failed to push live stock update',
          })}\n\n`
        );
      }
    } finally {
      pushing = false;
    }
  };

  await pushSnapshot(false);

  const pushInterval = setInterval(() => {
    pushSnapshot(true);
  }, 1000);

  req.on('close', () => {
    closed = true;
    clearInterval(pushInterval);
  });
}

export async function searchStocks(req, res, next) {
  try {
    const q = String(req.query.q || '').trim();
    if (!q) {
      return res.json({ results: [] });
    }

    const apiKey = process.env.TWELVE_DATA_API_KEY?.trim();

    if (apiKey) {
      const url = `https://api.twelvedata.com/symbol_search?symbol=${encodeURIComponent(
        q
      )}&outputsize=12&apikey=${encodeURIComponent(apiKey)}`;
      const response = await fetch(url);
      const payload = await response.json();
      const raw = Array.isArray(payload?.data) ? payload.data : [];

      const results = raw.map((item) => ({
        symbol: item.exchange ? `${item.symbol}:${item.exchange}` : item.symbol,
        displaySymbol: item.symbol,
        name: item.instrument_name || item.symbol,
        exchange: item.exchange || 'MARKET',
        type: item.instrument_type || 'Equity',
      }));

      return res.json({ results });
    }

    const url = `https://query1.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(
      q
    )}&quotesCount=12&newsCount=0`;
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
        Accept: 'application/json',
      },
    });
    const payload = await response.json();
    const quotes = Array.isArray(payload?.quotes) ? payload.quotes : [];

    const results = quotes
      .filter((item) => item.symbol && (item.quoteType === 'EQUITY' || item.quoteType === 'ETF'))
      .map((item) => ({
        symbol: item.symbol,
        displaySymbol: item.symbol.replace(/\.(NS|BO)$/i, ''),
        name: item.shortname || item.longname || item.symbol,
        exchange: item.exchDisp || item.exchange || 'MARKET',
        type: item.quoteType || 'EQUITY',
      }));

    return res.json({ results });
  } catch (err) {
    return next(err);
  }
}
