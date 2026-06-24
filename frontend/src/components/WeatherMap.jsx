import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function MapView({ center }) {
  const map = useMap();
  if (center) {
    map.setView(center, 13);
  }
  return null;
}

function WeatherMap({ location, zoom = 13 }) {
  if (!location || !location.coordinates) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-12 flex flex-col items-center justify-center">
        <div className="text-6xl mb-4">🗺️</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">Search for a location</h3>
        <p className="text-gray-500">The map will display your selected location</p>
      </div>
    );
  }

  const position = [location.coordinates.lat, location.coordinates.lon];
  const locationName = location.city || location.value || 'Location';
  const country = location.country || '';

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <MapContainer
        center={position}
        zoom={zoom}
        style={{ height: '400px', width: '100%' }}
      >
        <MapView center={position} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            <div className="text-center">
              <div className="font-semibold text-lg">{locationName}</div>
              {country && <div className="text-gray-600">{country}</div>}
              <div className="text-sm text-gray-500 mt-1">
                {position[0].toFixed(4)}, {position[1].toFixed(4)}
              </div>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default WeatherMap;