import { getPortfolioValue } from './portfolioController.js';
import { getMonthlyExpenses } from './expenseController.js';

export const getDashboard = async (req,res) => {
  try {
    const portfolio = await (async ()=>{
      const { total, assets } = await new Promise((resolve,reject)=>{
        getPortfolioValue(req,{json:resolve,status:()=>({json:reject})});
      });
      return { total, assets };
    })();

    const expenses = await (async ()=>{
      const { total, expenses } = await new Promise((resolve,reject)=>{
        getMonthlyExpenses(req,{json:resolve,status:()=>({json:reject})});
      });
      return { total, expenses };
    })();

    res.json({ portfolio, expenses });
    try {
      const io = req.app.get('io');
      if (io && req.userId) {
        io.to(`user:${req.userId}`).emit('dashboardPortfolio', { total: portfolio.total, assets: portfolio.assets });
      }
    } catch {}
  } catch (err) {
    res.status(500).json({ message: 'Dashboard error' });
  }
};