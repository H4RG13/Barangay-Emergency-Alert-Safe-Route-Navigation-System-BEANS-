import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { AlertsProvider } from './context/AlertsContext';
import authApi from './api/authApi';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import MapPage from './pages/MapPage';
import Alerts from './pages/Alerts';
import AdminPanel from './pages/AdminPanel/AdminPanel';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const user = authApi.getCurrentUser();
  return user ? children : <Navigate to="/login" />;
};

// Admin Only Route
const AdminRoute = ({ children }) => {
  const user = authApi.getCurrentUser();
  return user && user.role === 'admin' ? children : <Navigate to="/dashboard" />;
};

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = authApi.getCurrentUser();
    setUser(currentUser);
  }, []);

  return (
    <AlertsProvider>
      <Router>
        {user && <Navbar />}
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/map"
            element={
              <ProtectedRoute>
                <MapPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/alerts"
            element={
              <ProtectedRoute>
                <Alerts />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminPanel />
              </AdminRoute> 
            }
          />

          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </AlertsProvider>
  );
}

export default App;
