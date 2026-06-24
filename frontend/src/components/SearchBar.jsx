import { useState } from 'react';

function SearchBar({ onSearch, loading }) {
  const [locationType, setLocationType] = useState('city');
  const [locationValue, setLocationValue] = useState('');
  const [validationError, setValidationError] = useState(null);

  const validateInput = () => {
    const value = locationValue.trim();
    setValidationError(null);

    if (!value) {
      setValidationError('Please enter a location to search');
      return false;
    }

    if (locationType === 'coordinates') {
      const coords = value.split(',').map(c => parseFloat(c.trim()));
      if (coords.length !== 2 || isNaN(coords[0]) || isNaN(coords[1])) {
        setValidationError('Please enter coordinates in format: lat,lon (e.g., 40.7128,-74.0060)');
        return false;
      }
      if (coords[0] < -90 || coords[0] > 90) {
        setValidationError('Latitude must be between -90 and 90');
        return false;
      }
      if (coords[1] < -180 || coords[1] > 180) {
        setValidationError('Longitude must be between -180 and 180');
        return false;
      }
    }

    if (locationType === 'zip' && !/^\d{4,10}$/.test(value.replace(/\D/g, ''))) {
      setValidationError('Please enter a valid zip code (4-10 digits)');
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateInput()) {
      onSearch(locationType, locationValue.trim());
    }
  };

  const placeholders = {
    city: 'e.g., New York',
    zip: 'e.g., 10001',
    coordinates: 'e.g., 40.7128,-74.0060',
    landmark: 'e.g., Eiffel Tower'
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto space-y-4">
      <div className="flex flex-col lg:flex-row gap-3">
        <select
          value={locationType}
          onChange={(e) => {
            setLocationType(e.target.value);
            setValidationError(null);
          }}
          className="w-full lg:w-auto px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-base"
        >
          <option value="city">City</option>
          <option value="zip">Zip Code</option>
          <option value="coordinates">Coordinates</option>
          <option value="landmark">Landmark</option>
        </select>
        <input
          type="text"
          value={locationValue}
          onChange={(e) => {
            setLocationValue(e.target.value);
            if (validationError) setValidationError(null);
          }}
          placeholder={placeholders[locationType]}
          className="flex-1 w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-base"
        />
        <button
          type="submit"
          disabled={loading}
          className={`w-full lg:w-auto px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-200 text-base ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white'
          }`}
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Searching...
            </div>
          ) : (
            'Search'
          )}
        </button>
      </div>
      {validationError && (
        <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 px-4 py-3 rounded-xl">
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span className="text-sm">{validationError}</span>
        </div>
      )}
    </form>
  );
}

export default SearchBar;
