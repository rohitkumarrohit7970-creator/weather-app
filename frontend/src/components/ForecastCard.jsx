function ForecastCard({ forecast }) {
  if (!forecast || forecast.length === 0) return null;

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {forecast.map((day, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-lg p-6 text-center transition-all duration-200 hover:shadow-xl hover:-translate-y-2 border border-gray-100"
        >
          <div className="text-lg font-bold text-gray-800 mb-3">{formatDate(day.date)}</div>
          <img
            src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
            alt={day.description}
            className="w-24 h-24 mx-auto mb-3"
          />
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-2xl font-bold text-gray-900">{Math.round(day.temperature.max)}°</span>
            <span className="text-lg text-gray-400">/ {Math.round(day.temperature.min)}°</span>
          </div>
          <div className="text-base text-gray-600 capitalize mb-3 font-medium">{day.description}</div>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <span>💧</span>
              <span>{day.humidity}%</span>
            </div>
            <div className="flex items-center gap-1">
              <span>💨</span>
              <span>{day.windSpeed} m/s</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ForecastCard;
