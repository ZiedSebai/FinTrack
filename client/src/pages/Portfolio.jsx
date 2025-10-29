import { useState, useEffect } from 'react';
import { portfolio } from '../api/api';
import Navbar from '../components/Navbar';
import { Plus, Trash2, TrendingUp } from 'lucide-react';

export default function Portfolio() {
  const [assets, setAssets] = useState([]);
  const [portfolioValue, setPortfolioValue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    symbol: '',
    type: 'stock',
    amount: '',
  });

  useEffect(() => {
    fetchPortfolio();
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
    const streamUrl = `${baseUrl}/api/portfolio/value/stream?token=${encodeURIComponent(token)}`;
    const es = new EventSource(streamUrl);
    es.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data && typeof data.total !== 'undefined') {
          setPortfolioValue((prev) => {
            if (data.total === 0 && prev && prev.total && prev.total > 0) {
              return prev;
            }
            return data;
          });
        }
      } catch {}
    };
    es.onerror = () => {
      es.close();
    };
    return () => es.close();
  }, []);

  const fetchPortfolio = async () => {
    try {
      const [assetsRes, valueRes] = await Promise.all([
        portfolio.getAll(),
        portfolio.getValue(),
      ]);
      setAssets(assetsRes.data);
      setPortfolioValue(valueRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load portfolio');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await portfolio.add({
        ...formData,
        amount: parseFloat(formData.amount),
      });
      setFormData({ symbol: '', type: 'stock', amount: '' });
      setShowForm(false);
      fetchPortfolio();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add asset');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this asset?')) return;
    try {
      await portfolio.delete(id);
      fetchPortfolio();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete asset');
    }
  };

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

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Portfolio</h1>
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
            >
              <Plus size={20} />
              <span>Add Asset</span>
            </button>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {portfolioValue && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Total Portfolio Value</p>
                  <p className="text-4xl font-bold text-green-600">
                    ${portfolioValue.total?.toFixed(2) || '0.00'}
                  </p>
                </div>
                <TrendingUp className="text-green-600" size={48} />
              </div>
            </div>
          )}

          {showForm && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">Add New Asset</h2>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Symbol
                  </label>
                  <input
                    type="text"
                    value={formData.symbol}
                    onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    placeholder="AAPL, BTC, etc."
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="stock">Stock</option>
                    <option value="crypto">Crypto</option>
                    <option value="etf">ETF</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Amount
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    placeholder="10"
                    required
                  />
                </div>

                <div className="md:col-span-3 flex space-x-4">
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
                  >
                    Add Asset
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Symbol
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Value
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {assets.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                      No assets in portfolio. Add your first asset to get started!
                    </td>
                  </tr>
                ) : (
                  assets.map((asset) => {
                    const assetValue = portfolioValue?.assets?.find(
                      (a) => a.symbol === asset.symbol
                    );
                    return (
                      <tr key={asset._id}>
                        <td className="px-6 py-4 whitespace-nowrap font-medium">
                          {asset.symbol}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                          {asset.type}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">{asset.amount}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          ${assetValue?.price?.toFixed(2) || '0.00'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap font-semibold text-green-600">
                          ${assetValue?.value?.toFixed(2) || '0.00'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <button
                            onClick={() => handleDelete(asset._id)}
                            className="text-red-600 hover:text-red-800 transition"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
