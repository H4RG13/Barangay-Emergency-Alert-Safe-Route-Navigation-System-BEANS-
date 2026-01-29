import React, { useEffect, useState } from 'react';
import alertApi from '../api/alertApi';
import LoadingSpinner from '../components/LoadingSpinner';

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await alertApi.getAllAlerts();
        setAlerts(response.data);
      } catch (error) {
        console.error('Error fetching alerts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-8">Active Alerts</h1>
      <div className="grid grid-cols-1 gap-4">
        {alerts.length === 0 ? (
          <p className="text-gray-600">No active alerts</p>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-xl font-bold text-red-600">{alert.type.toUpperCase()}</h2>
                <span className={`px-3 py-1 rounded-full text-sm ${alert.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                  {alert.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-gray-700 mb-3">{alert.message}</p>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div>📍 Lat: {alert.latitude.toFixed(4)}</div>
                <div>📍 Lng: {alert.longitude.toFixed(4)}</div>
                <div>📅 {new Date(alert.createdAt).toLocaleString()}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Alerts;
