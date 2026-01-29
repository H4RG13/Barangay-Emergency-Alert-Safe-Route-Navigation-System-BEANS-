import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';

// Fix default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const getAlertColor = (type) => {
  const colors = {
    fire: '#ff0000',
    flood: '#0066ff',
    earthquake: '#ffaa00',
  };
  return colors[type] || '#666666';
};

const MapView = ({ alerts = [], hazards = [], evacuationCenters = [] }) => {
  const center = [12.8566, 121.0355]; // Philippines center

  return (
    <div className="w-full h-screen">
      <MapContainer center={center} zoom={6} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />

        {/* Alerts */}
        {alerts.map((alert) => (
          <div key={alert.id}>
            <Marker position={[alert.latitude, alert.longitude]}>
              <Popup>
                <div className="text-sm">
                  <p className="font-bold">{alert.type.toUpperCase()}</p>
                  <p>{alert.message}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(alert.createdAt).toLocaleString()}
                  </p>
                </div>
              </Popup>
            </Marker>
            <Circle
              center={[alert.latitude, alert.longitude]}
              radius={5000}
              pathOptions={{ color: getAlertColor(alert.type), fillOpacity: 0.1 }}
            />
          </div>
        ))}

        {/* Hazards */}
        {hazards.map((hazard) => (
          <Marker
            key={`hazard-${hazard.id}`}
            position={[hazard.latitude, hazard.longitude]}
            icon={L.divIcon({
              className: 'bg-yellow-500 h-8 w-8 rounded-full border-2 border-yellow-700',
            })}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-bold">{hazard.name}</p>
                <p>{hazard.description}</p>
                <p className="text-xs text-gray-500">{hazard.category}</p>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Evacuation Centers */}
        {evacuationCenters.map((center) => (
          <Marker
            key={`center-${center.id}`}
            position={[center.latitude, center.longitude]}
            icon={L.divIcon({
              className: 'bg-green-500 h-8 w-8 rounded-full border-2 border-green-700',
            })}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-bold">{center.name}</p>
                <p>{center.address}</p>
                <p className="text-xs">
                  Capacity: {center.currentOccupancy}/{center.capacity}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapView;
