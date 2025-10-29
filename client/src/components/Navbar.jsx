import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Receipt, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-slate-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="text-xl font-bold">
              FinTrack+
            </Link>
            <div className="hidden md:flex space-x-4">
              <Link
                to="/dashboard"
                className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-slate-700 transition"
              >
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </Link>
              <Link
                to="/portfolio"
                className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-slate-700 transition"
              >
                <Briefcase size={18} />
                <span>Portfolio</span>
              </Link>
              <Link
                to="/expenses"
                className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-slate-700 transition"
              >
                <Receipt size={18} />
                <span>Expenses</span>
              </Link>
              <Link
                to="/profile"
                className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-slate-700 transition"
              >
                <User size={18} />
                <span>Profile</span>
              </Link>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 rounded-md bg-red-600 hover:bg-red-700 transition"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
