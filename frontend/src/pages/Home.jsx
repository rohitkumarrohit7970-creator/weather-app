import { useState } from 'react';
import { useWeather } from '../contexts/WeatherContext';
import { useRecords } from '../contexts/RecordsContext';
import SearchBar from '../components/SearchBar';
import LocationButton from '../components/LocationButton';
import WeatherCard from '../components/WeatherCard';
import ForecastCard from '../components/ForecastCard';
import WeatherMap from '../components/WeatherMap';

function Home() {
  const {
    currentWeather,
    forecast,
    loading,
    error,
    fetchCurrentWeather,
    fetchForecast,
    fetchByLocation,
    clearError,
    setError
  } = useWeather();
  
  const { createRecord } = useRecords();
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSearch = async (type, value) => {
    clearError();
    try {
      await Promise.all([
        fetchCurrentWeather(type, value),
        fetchForecast(type, value)
      ]);
    } catch (err) {
      console.error('Search failed:', err);
    }
  };

  const handleLocationFound = async (lat, lon) => {
    clearError();
    try {
      await Promise.all([
        fetchByLocation(lat, lon),
        fetchForecast('coordinates', `${lat},${lon}`)
      ]);
    } catch (err) {
      console.error('Location weather failed:', err);
    }
  };

  const handleSaveRecord = async () => {
    if (!currentWeather || !currentWeather?.location) return;
    setSaveLoading(true);
    setSaveSuccess(false);
    try {
      await createRecord({
        location: currentWeather.location,
        currentWeather: currentWeather.currentWeather || currentWeather,
        forecast: forecast?.forecast || forecast
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Save failed:', err);
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
          Weather Forecast
        </h1>
        <p className="text-xl text-gray-600 mb-8">Get real-time weather and forecasts for any location</p>
        
        {/* Search & Location */}
        <div className="space-y-6">
          <SearchBar onSearch={handleSearch} loading={loading} />
          <div className="flex flex-col items-center gap-2 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">Or use your current location:</p>
            <LocationButton onLocationFound={handleLocationFound} onError={setError} />
            <p className="text-xs text-gray-400">Location may not work on all networks</p>
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600 text-lg">Fetching weather data...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="max-w-md mx-auto bg-red-50 border border-red-200 rounded-2xl p-8 text-center shadow-lg">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-red-800 mb-3">
            {error.toLowerCase().includes('network') || error.toLowerCase().includes('timeout')
              ? 'Network Error'
              : error.toLowerCase().includes('not found')
              ? 'Location Not Found'
              : 'Oops! Something went wrong'}
          </h3>
          <p className="text-red-600 mb-6 leading-relaxed">
            {error.toLowerCase().includes('network') || error.toLowerCase().includes('timeout')
              ? 'Please check your internet connection and try again.'
              : error.toLowerCase().includes('not found')
              ? 'We could not find that location. Please check the spelling and try again.'
              : error}
          </p>
          <button
            onClick={clearError}
            className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors shadow-md"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Weather Data */}
      {currentWeather && !loading && !error && (
        <div className="space-y-8">
          {/* Save Button */}
          <div className="flex justify-center">
            <button
              onClick={handleSaveRecord}
              disabled={saveLoading}
              className={`px-8 py-3 rounded-xl font-semibold text-white shadow-lg transition-all duration-200 ${
                saveSuccess
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-purple-600 hover:bg-purple-700'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {saveLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Saving...
                </div>
              ) : saveSuccess ? (
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Saved!
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                  </svg>
                  Save to Records
                </div>
              )}
            </button>
          </div>

          {/* Weather & Map Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <WeatherCard
              weather={currentWeather.currentWeather || currentWeather}
              location={currentWeather.location}
            />
            <WeatherMap
              location={currentWeather.location}
              zoom={13}
            />
          </div>

          {/* Forecast */}
          {forecast && (
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                5-Day Forecast
              </h2>
              <ForecastCard forecast={forecast.forecast || forecast} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Home;
