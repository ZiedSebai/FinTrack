import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

export function usePortfolioSocket(userId) {
  const [portfolio, setPortfolio] = useState(null);
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    if (!userId) return;
    const socket = io('/', {
      query: { userId },
      transports: ['websocket']
    });
    socket.on('portfolioValue', (data) => setPortfolio(data));
    socket.on('dashboardPortfolio', (data) => setDashboard(data));
    return () => socket.disconnect();
  }, [userId]);

  return { portfolio, dashboard };
}
