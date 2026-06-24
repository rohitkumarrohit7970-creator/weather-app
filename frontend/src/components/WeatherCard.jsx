function WeatherCard({ weather, location }) {
  if (!weather) return null;

  const stats = [
    {
      label: 'Feels Like',
      value: `${Math.round(weather.feelsLike)}°C`,
      icon: '🌡️'
    },
    {
      label: 'Humidity',
      value: `${weather.humidity}%`,
      icon: '💧'
    },
    {
      label: 'Wind Speed',
      value: `${weather.windSpeed} m/s`,
      icon: '💨'
    },
    {
      label: 'Pressure',
      value: `${weather.pressure} hPa`,
      icon: '🔬'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Main Weather Card */}
      <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl shadow-2xl p-8 md:p-12 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Location & Info */}
          <div className="text-center md:text-left flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              {location.city || location.value}, {location.country || ''}
            </h2>
            <p className="text-blue-100 text-lg capitalize">{weather.description}</p>
            
            <div className="mt-6 flex items-center justify-center md:justify-start gap-4">
              <div className="text-7xl md:text-8xl font-extrabold">
                {Math.round(weather.temperature)}°C
              </div>
            </div>
          </div>
          
          {/* Weather Icon */}
          <div className="flex-shrink-0">
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`}
              alt={weather.description}
              className="w-48 h-48 md:w-56 md:h-56 drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl shadow-lg p-6 text-center transition-all duration-200 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-gray-500 text-sm uppercase tracking-wide font-medium mb-1">{stat.label}</div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherCard;
