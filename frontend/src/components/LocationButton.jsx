import { useState } from 'react';

function LocationButton({ onLocationFound, onError }) {
  const [loading, setLoading] = useState(false);

  const getLocation = () => {
    setLoading(true);
    if (!navigator.geolocation) {
      const msg = 'Geolocation is not supported by your browser!';
      console.error(msg);
      if (onError) onError(msg);
      setLoading(false);
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        onLocationFound(position.coords.latitude, position.coords.longitude);
        setLoading(false);
      },
      (error) => {
        let msg;
        switch(error.code) {
          case error.PERMISSION_DENIED:
            msg = 'Permission to access location denied! Please allow location access in your browser settings!';
            break;
          case error.POSITION_UNAVAILABLE:
            msg = 'Location information is unavailable!';
            break;
          case error.TIMEOUT:
            msg = 'The request to get your location timed out! Try searching for your city instead!';
            break;
          default:
            msg = 'An unknown error occurred while getting your location!';
        }
        console.error('Error getting location:', error, msg);
        if (onError) onError(msg);
        setLoading(false);
      },
      {
        enableHighAccuracy: false,
        timeout: 60000,
        maximumAge: 0
      }
    );
  };

  return (
    <button
      onClick={getLocation}
      disabled={loading}
      className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium disabled:opacity-50"
    >
      {loading ? 'Getting location...' : 'Use My Location'}
    </button>
  );
}

export default LocationButton;
