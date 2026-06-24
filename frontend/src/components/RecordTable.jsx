function RecordTable({ records, onDelete, onEdit }) {
  if (!records || records.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 text-center">
        <div className="text-5xl sm:text-6xl mb-4">📭</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No records found</h3>
        <p className="text-gray-500">Start by creating a new weather record!</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl shadow-xl">
      <table className="min-w-full bg-white">
        <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <tr>
            <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap">Location</th>
            <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap">Temp</th>
            <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap">Humidity</th>
            <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap">Wind</th>
            <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap">Created</th>
            <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap">Actions</th>
          </tr>
        </thead>
        <tbody className="text-gray-700 divide-y divide-gray-200">
          {records.map((record) => (
            <tr key={record._id} className="hover:bg-gray-50 transition-colors duration-150">
              <td className="px-4 sm:px-6 py-4">
                <div className="font-medium text-gray-900 text-sm sm:text-base">
                  {record.location.city || record.location.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-500">
                  {record.location.country}
                </div>
              </td>
              <td className="px-4 sm:px-6 py-4 text-sm sm:text-base whitespace-nowrap">
                {record.currentWeather?.temperature !== undefined
                  ? `${Math.round(record.currentWeather.temperature)}°C`
                  : '-'}
              </td>
              <td className="px-4 sm:px-6 py-4 text-sm sm:text-base whitespace-nowrap">
                {record.currentWeather?.humidity !== undefined
                  ? `${record.currentWeather.humidity}%`
                  : '-'}
              </td>
              <td className="px-4 sm:px-6 py-4 text-sm sm:text-base whitespace-nowrap">
                {record.currentWeather?.windSpeed !== undefined
                  ? `${record.currentWeather.windSpeed} m/s`
                  : '-'}
              </td>
              <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm whitespace-nowrap">
                {new Date(record.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </td>
              <td className="px-4 sm:px-6 py-4">
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={() => onEdit(record)}
                    className="w-full sm:w-auto px-3 py-1.5 text-xs sm:text-sm font-medium text-blue-600 hover:text-white hover:bg-blue-600 rounded-lg transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(record._id)}
                    className="w-full sm:w-auto px-3 py-1.5 text-xs sm:text-sm font-medium text-red-600 hover:text-white hover:bg-red-600 rounded-lg transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecordTable;
