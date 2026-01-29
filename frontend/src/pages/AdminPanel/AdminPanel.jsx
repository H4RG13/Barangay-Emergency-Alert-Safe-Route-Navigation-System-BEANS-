import React, { useState } from 'react';
import SendAlert from './SendAlert';
import Hazards from './Hazards';
import EvacCenters from './EvacCenters';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('alerts');

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-8">Administration Panel</h1>

      <div className="flex space-x-4 mb-8">
        <button
          onClick={() => setActiveTab('alerts')}
          className={`px-6 py-2 rounded-lg font-semibold ${
            activeTab === 'alerts'
              ? 'bg-blue-500 text-white'
              : 'bg-white text-gray-700 shadow'
          }`}
        >
          Send Alerts
        </button>
        <button
          onClick={() => setActiveTab('hazards')}
          className={`px-6 py-2 rounded-lg font-semibold ${
            activeTab === 'hazards'
              ? 'bg-blue-500 text-white'
              : 'bg-white text-gray-700 shadow'
          }`}
        >
          Hazards
        </button>
        <button
          onClick={() => setActiveTab('evac')}
          className={`px-6 py-2 rounded-lg font-semibold ${
            activeTab === 'evac'
              ? 'bg-blue-500 text-white'
              : 'bg-white text-gray-700 shadow'
          }`}
        >
          Evacuation Centers
        </button>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-md">
        {activeTab === 'alerts' && <SendAlert />}
        {activeTab === 'hazards' && <Hazards />}
        {activeTab === 'evac' && <EvacCenters />}
      </div>
    </div>
  );
};

export default AdminPanel;
