import React, { useEffect, useState } from 'react';
import alertApi from '../api/alertApi';
import hazardApi from '../api/hazardApi';
import evacApi from '../api/evacApi';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const [stats, setStats] = useState({
    alerts: 0,
    hazards: 0,
    evacuationCenters: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [alertsRes, hazardsRes, evacRes] = await Promise.all([
          alertApi.getAllAlerts(),
          hazardApi.getAllHazards(),
          evacApi.getAllEvacCenters(),
        ]);

        setStats({
          alerts: alertsRes.data.length,
          hazards: hazardsRes.data.length,
          evacuationCenters: evacRes.data.length,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-4xl font-bold text-red-500 mb-2">{stats.alerts}</div>
          <p className="text-gray-600">Active Alerts</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-4xl font-bold text-yellow-500 mb-2">{stats.hazards}</div>
          <p className="text-gray-600">Hazards</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-4xl font-bold text-green-500 mb-2">{stats.evacuationCenters}</div>
          <p className="text-gray-600">Evacuation Centers</p>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">System Overview</h2>
        <p className="text-gray-600 mb-4">
          Welcome to BEANS - Community Hazard Alert & Mapping System
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>View real-time hazard alerts and their locations</li>
          <li>Manage evacuation centers and capacity</li>
          <li>Track identified hazards by category</li>
          <li>Receive instant notifications of new threats</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
