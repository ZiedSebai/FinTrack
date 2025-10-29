import { useState, useEffect } from 'react';
import { dashboard } from '../api/api';
import Navbar from '../components/Navbar';
import { PortfolioLineChart, ExpensesBarChart } from '../components/Charts';
import { TrendingUp, DollarSign } from 'lucide-react';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await dashboard.get();
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const portfolioChartData = data?.portfolio?.assets?.map((asset) => ({
    name: asset.symbol,
    value: asset.value,
  })) || [];

  const expensesChartData = data?.expenses?.expenses?.reduce((acc, expense) => {
    const existing = acc.find((item) => item.category === expense.category);
    if (existing) {
      existing.amount += expense.amount;
    } else {
      acc.push({ category: expense.category, amount: expense.amount });
    }
    return acc;
  }, []) || [];

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-xl">Loading...</div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Portfolio Total</p>
                  <p className="text-3xl font-bold text-green-600">
                    ${data?.portfolio?.total?.toFixed(2) || '0.00'}
                  </p>
                </div>
                <TrendingUp className="text-green-600" size={40} />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Monthly Expenses</p>
                  <p className="text-3xl font-bold text-red-600">
                    ${data?.expenses?.total?.toFixed(2) || '0.00'}
                  </p>
                </div>
                <DollarSign className="text-red-600" size={40} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Portfolio Distribution</h2>
              {portfolioChartData.length > 0 ? (
                <PortfolioLineChart data={portfolioChartData} />
              ) : (
                <p className="text-gray-500 text-center py-8">No portfolio data available</p>
              )}
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">Expenses by Category</h2>
              {expensesChartData.length > 0 ? (
                <ExpensesBarChart data={expensesChartData} />
              ) : (
                <p className="text-gray-500 text-center py-8">No expense data available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
