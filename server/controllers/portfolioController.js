import Portfolio from '../models/portfolio.js';
import { getPriceCached, getPrice } from '../utils/externalAPI.js';

export const addAsset = async (req,res) => {
  const { symbol, type, amount } = req.body;
  const asset = await Portfolio.create({ user: req.userId, symbol, type, amount });
  res.status(201).json(asset);
};

export const getAssets = async (req,res) => {
  const assets = await Portfolio.find({ user: req.userId });
  res.json(assets);
};

export const deleteAsset = async (req,res) => {
  await Portfolio.findOneAndDelete({ _id: req.params.id, user: req.userId });
  res.json({ message: 'Deleted' });
};

export const getPortfolioValue = async (req,res) => {
  const assets = await Portfolio.find({ user: req.userId });
  let total = 0;
  const detailed = [];

  const prices = await Promise.all(
    assets.map(async (asset) => {
      let price = await getPriceCached(asset.symbol, asset.type, 3000);
      if (!price || price === 0) {
        price = await getPrice(asset.symbol, asset.type);
      }
      return { asset, price };
    })
  );

  for (const { asset, price } of prices) {
    const value = price * asset.amount;
    total += value;
    detailed.push({ ...asset._doc, price, value });
  }
  res.json({ total, assets: detailed });
  try {
    const io = req.app.get('io');
    if (io && req.userId) {
      io.to(`user:${req.userId}`).emit('portfolioValue', { total, assets: detailed });
    }
  } catch {}
};

// Server-Sent Events (SSE) stream for near real-time portfolio updates.
// Clients can subscribe to GET /api/portfolio/value/stream and will receive
// periodic JSON updates. Uses cached price lookups to reduce API calls.
export const streamPortfolio = async (req, res) => {
  // SSE headers
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive'
  });

  // helper to send an SSE message
  const send = (event, data) => {
    const payload = `data: ${JSON.stringify(data)}\n\n`;
    res.write(payload);
  };

  let intervalId;
  let closed = false;

  // send initial value immediately
  const sendPortfolio = async () => {
    try {
      const assets = await Portfolio.find({ user: req.userId });
      let total = 0;
      const detailed = [];

      // Parallel fetch with quick fallback for zeros
      const prices = await Promise.all(
        assets.map(async (asset) => {
          let price = await getPriceCached(asset.symbol, asset.type, 2000);
          if (!price || price === 0) {
            price = await getPrice(asset.symbol, asset.type);
          }
          return { asset, price };
        })
      );

      for (const { asset, price } of prices) {
        const value = price * asset.amount;
        total += value;
        detailed.push({ ...asset._doc, price, value });
      }
      send('portfolio', { total, assets: detailed, timestamp: Date.now() });
    } catch (err) {
      send('error', { message: err.message });
    }
  };

  // initial
  sendPortfolio();

  // Send updates every 2 seconds (adjust as needed)
  intervalId = setInterval(() => {
    if (closed) return;
    sendPortfolio();
  }, 2000);

  // cleanup on client disconnect
  req.on('close', () => {
    closed = true;
    clearInterval(intervalId);
    res.end();
  });
};