import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import authApi from '../api/authApi';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = authApi.getCurrentUser();

  const handleLogout = () => {
    authApi.logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'text-blue-500' : 'text-gray-700';

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="text-2xl font-bold text-blue-600">
              🚨 BEANS
            </Link>
            {user && (
              <div className="hidden md:flex space-x-4">
                <Link to="/dashboard" className={`${isActive('/dashboard')} hover:text-blue-500`}>
                  Dashboard
                </Link>
                <Link to="/map" className={`${isActive('/map')} hover:text-blue-500`}>
                  Map
                </Link>
                <Link to="/alerts" className={`${isActive('/alerts')} hover:text-blue-500`}>
                  Alerts
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className={`${isActive('/admin')} hover:text-blue-500`}>
                    Admin
                  </Link>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-gray-700">{user.email}</span>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
