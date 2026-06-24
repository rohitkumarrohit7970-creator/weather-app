import { useState, useEffect } from 'react';

function RecordModal({ isOpen, onClose, onSave, record = null }) {
  const [formData, setFormData] = useState({
    location: {
      type: 'city',
      value: '',
      city: '',
      country: '',
      coordinates: { lat: '', lon: '' }
    },
    currentWeather: {
      temperature: '',
      feelsLike: '',
      humidity: '',
      pressure: '',
      windSpeed: '',
      description: '',
      icon: '01d'
    }
  });

  useEffect(() => {
    if (record) {
      setFormData({
        location: record.location || {
          type: 'city',
          value: '',
          city: '',
          country: '',
          coordinates: { lat: '', lon: '' }
        },
        currentWeather: record.currentWeather || {
          temperature: '',
          feelsLike: '',
          humidity: '',
          pressure: '',
          windSpeed: '',
          description: '',
          icon: '01d'
        }
      });
    } else {
      setFormData({
        location: {
          type: 'city',
          value: '',
          city: '',
          country: '',
          coordinates: { lat: '', lon: '' }
        },
        currentWeather: {
          temperature: '',
          feelsLike: '',
          humidity: '',
          pressure: '',
          windSpeed: '',
          description: '',
          icon: '01d'
        }
      });
    }
  }, [record]);

  const handleChange = (path, value) => {
    setFormData(prev => {
      const parts = path.split('.');
      const newData = { ...prev };
      let current = newData;
      for (let i = 0; i < parts.length - 1; i++) {
        current[parts[i]] = { ...current[parts[i]] };
        current = current[parts[i]];
      }
      current[parts[parts.length - 1]] = value;
      return newData;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData, record?._id);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">
            {record ? 'Edit Record' : 'Create Record'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Location Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700">Location</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={formData.location.type}
                  onChange={(e) => handleChange('location.type', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="city">City</option>
                  <option value="zip">Zip Code</option>
                  <option value="coordinates">Coordinates</option>
                  <option value="landmark">Landmark</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
                <input
                  type="text"
                  value={formData.location.value}
                  onChange={(e) => handleChange('location.value', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input
                  type="text"
                  value={formData.location.city}
                  onChange={(e) => handleChange('location.city', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                <input
                  type="text"
                  value={formData.location.country}
                  onChange={(e) => handleChange('location.country', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Weather Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700">Weather</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
                <input
                  type="number"
                  value={formData.currentWeather.temperature}
                  onChange={(e) => handleChange('currentWeather.temperature', parseFloat(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Feels Like (°C)</label>
                <input
                  type="number"
                  value={formData.currentWeather.feelsLike}
                  onChange={(e) => handleChange('currentWeather.feelsLike', parseFloat(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Humidity (%)</label>
                <input
                  type="number"
                  value={formData.currentWeather.humidity}
                  onChange={(e) => handleChange('currentWeather.humidity', parseFloat(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pressure (hPa)</label>
                <input
                  type="number"
                  value={formData.currentWeather.pressure}
                  onChange={(e) => handleChange('currentWeather.pressure', parseFloat(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Wind Speed (m/s)</label>
                <input
                  type="number"
                  value={formData.currentWeather.windSpeed}
                  onChange={(e) => handleChange('currentWeather.windSpeed', parseFloat(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  value={formData.currentWeather.description}
                  onChange={(e) => handleChange('currentWeather.description', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
            >
              {record ? 'Update Record' : 'Create Record'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-xl transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RecordModal;