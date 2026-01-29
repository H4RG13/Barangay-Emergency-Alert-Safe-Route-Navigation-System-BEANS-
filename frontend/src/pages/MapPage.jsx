import React, { useEffect, useState } from 'react';
import MapView from '../components/MapView';
import alertApi from '../api/alertApi';
import hazardApi from '../api/hazardApi';
import evacApi from '../api/evacApi';
import useAlertsSignalR from '../hooks/useAlertsSignalR';

const MapPage = () => {
  const [alerts, setAlerts] = useState([]);
  const [hazards, setHazards] = useState([]);
  const [evacuationCenters, setEvacuationCenters] = useState([]);
  const [loading, setLoading] = useState(true);
  useAlertsSignalR();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [alertsRes, hazardsRes, evacRes] = await Promise.all([
          alertApi.getAllAlerts(),
          hazardApi.getAllHazards(),
          evacApi.getAllEvacCenters(),
        ]);

        setAlerts(alertsRes.data);
        setHazards(hazardsRes.data);
        setEvacuationCenters(evacRes.data);
      } catch (error) {
        console.error('Error fetching map data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <MapView alerts={alerts} hazards={hazards} evacuationCenters={evacuationCenters} />
  );
};

export default MapPage;
