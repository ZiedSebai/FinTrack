import { useState, useEffect } from 'react';
import { auth } from '../api/api';
import Navbar from '../components/Navbar';
import { User, Mail, DollarSign } from 'lucide-react';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [dailyBudget, setDailyBudget] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await auth.getMe();
      setUser(response.data);
      setDailyBudget(String(response.data?.dailyBudget ?? ''));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {};
      const parsed = parseFloat(dailyBudget);
      if (!isNaN(parsed) && parsed >= 0) payload.dailyBudget = parsed;
      const updated = await auth.updateMe(payload);
      setUser(updated.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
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
          <h1 className="text-3xl font-bold mb-8">Profile</h1>

          <div className="max-w-2xl bg-white rounded-lg shadow-md p-8">
            <div className="flex items-center justify-center mb-8">
              <div className="bg-blue-100 rounded-full p-6">
                <User className="text-blue-600" size={64} />
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <Mail className="text-gray-600" size={24} />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="text-lg font-medium">{user?.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <DollarSign className="text-gray-600" size={24} />
                <div>
                  <p className="text-sm text-gray-600">Preferred Currency</p>
                  <p className="text-lg font-medium">{user?.preferredCurrency || 'USD'}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <User className="text-gray-600" size={24} />
                <div>
                  <p className="text-sm text-gray-600">User ID</p>
                  <p className="text-lg font-medium font-mono">{user?.id}</p>
                </div>
              </div>

              <form onSubmit={handleSave} className="p-4 bg-gray-50 rounded-lg">
                <label className="block text-sm font-medium text-gray-700 mb-1">Daily Budget</label>
                <div className="flex items-center space-x-3">
                  <input
                    type="number"
                    step="0.01"
                    value={dailyBudget}
                    onChange={(e) => setDailyBudget(e.target.value)}
                    className="w-48 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    placeholder="25.00"
                  />
                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-blue-600 disabled:opacity-60 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                  >
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">Set a daily budget to track against today's spending.</p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
