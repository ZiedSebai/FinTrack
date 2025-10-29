import axios from 'axios';
export const getPrice = async (symbol, type) => {
  try {
    if (type === 'stock') {
      const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${process.env.ALPHA_VANTAGE_KEY}`;
      const { data } = await axios.get(url);
      const price = parseFloat(data['Global Quote']?.['05. price'] || 0);
      return price;
    }

    if (type === 'crypto') {
      const url = `https://www.alphavantage.co/query?function=CURRENCY_EXCHANGE_RATE&from_currency=${symbol}&to_currency=USD&apikey=${process.env.ALPHA_VANTAGE_KEY}`;
      const { data } = await axios.get(url);
      const rate = parseFloat(data['Realtime Currency Exchange Rate']?.['5. Exchange Rate'] || 0);
      if (rate && rate > 0) return rate;

      try {
        const coinMap = {
          btc: 'bitcoin',
          eth: 'ethereum',
          ltc: 'litecoin',
          bnb: 'binancecoin',
          ada: 'cardano',
          xrp: 'ripple',
          doge: 'dogecoin',
        };
        const id = coinMap[symbol.toLowerCase()] || symbol.toLowerCase();
        const cgUrl = `https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(id)}&vs_currencies=usd`;
        const { data: cgData } = await axios.get(cgUrl);
        const cgPrice = cgData?.[id]?.usd || 0;
        if (cgPrice && cgPrice > 0) return parseFloat(cgPrice);
      } catch (cgErr) {
        console.error('CoinGecko fallback error:', cgErr.message);
      }

      return 0;
    }
    if (type === 'currency') {
      const url = `https://api.exchangerate.host/latest?base=${symbol}&symbols=USD`;
      const { data } = await axios.get(url);
      return data.rates?.USD || 0;
    }
    return 0;
  } catch (err) {
    console.error('Price fetch error:', err.message);
    return 0;
  }
};

const priceCache = new Map();

export const getPriceCached = async (symbol, type, ttlMs = 15000) => {
  const key = `${type}:${symbol}`;
  const now = Date.now();
  const entry = priceCache.get(key);
  if (entry && entry.expires > now) {
    return entry.price;
  }
  const fresh = await getPrice(symbol, type);
  if (fresh && fresh > 0) {
    priceCache.set(key, { price: fresh, expires: now + ttlMs });
    return fresh;
  }
  if (entry && entry.price && entry.price > 0) {
    priceCache.set(key, { price: entry.price, expires: now + Math.min(5000, ttlMs) });
    return entry.price;
  }
  return 0;
};