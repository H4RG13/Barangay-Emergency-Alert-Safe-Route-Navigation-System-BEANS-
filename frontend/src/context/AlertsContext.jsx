import React, { createContext, useState, useCallback, useContext } from 'react';

const AlertsContext = createContext();

export const AlertsProvider = ({ children }) => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addAlert = useCallback((alert) => {
    setAlerts((prev) => {
      // Avoid duplicates
      if (prev.some((a) => a.id === alert.id)) {
        return prev;
      }
      return [alert, ...prev];
    });
  }, []);

  const removeAlert = useCallback((alertId) => {
    setAlerts((prev) => prev.filter((a) => a.id !== alertId));
  }, []);

  const updateAlert = useCallback((updatedAlert) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === updatedAlert.id ? updatedAlert : a))
    );
  }, []);

  const clearAlerts = useCallback(() => {
    setAlerts([]);
  }, []);

  const setAllAlerts = useCallback((newAlerts) => {
    setAlerts(newAlerts);
  }, []);

  return (
    <AlertsContext.Provider
      value={{
        alerts,
        loading,
        error,
        setLoading,
        setError,
        addAlert,
        removeAlert,
        updateAlert,
        clearAlerts,
        setAllAlerts,
      }}
    >
      {children}
    </AlertsContext.Provider>
  );
};

export const useAlerts = () => {
  const context = useContext(AlertsContext);
  if (!context) {
    throw new Error('useAlerts must be used within AlertsProvider');
  }
  return context;
};

export default AlertsContext;
