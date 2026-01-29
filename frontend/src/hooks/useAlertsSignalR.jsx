import { useEffect, useRef } from 'react';
import * as signalR from '@microsoft/signalr';
import { useAlerts } from '../context/AlertsContext';

const SIGNALR_URL = import.meta.env.VITE_SIGNALR_URL || 'https://localhost:7001/hubs/alerts';

export const useAlertsSignalR = () => {
  const connectionRef = useRef(null);
  const { addAlert, removeAlert, updateAlert } = useAlerts();

  useEffect(() => {
    const connection = new signalR.HubConnectionBuilder()
      .withUrl(SIGNALR_URL, {
        withCredentials: true,
      })
      .withAutomaticReconnect()
      .build();

    connectionRef.current = connection;

    connection.on('ReceiveAlert', (alert) => {
      console.log('New alert received:', alert);
      addAlert(alert);
    });

    connection.on('AlertUpdated', (alert) => {
      console.log('Alert updated:', alert);
      updateAlert(alert);
    });

    connection.on('AlertDeleted', (alertId) => {
      console.log('Alert deleted:', alertId);
      removeAlert(alertId);
    });

    connection.start().catch((err) => console.error('SignalR connection error:', err));

    return () => {
      if (connection) {
        connection.stop();
      }
    };
  }, [addAlert, removeAlert, updateAlert]);

  return connectionRef.current;
};

export default useAlertsSignalR;
