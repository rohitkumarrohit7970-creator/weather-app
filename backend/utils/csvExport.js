const createCsv = (records) => {
  const headers = [
    'ID',
    'Location Type',
    'Location Value',
    'City',
    'Country',
    'Temperature (°C)',
    'Humidity (%)',
    'Wind Speed (m/s)',
    'Description',
    'Created At'
  ];

  const rows = records.map(record => [
    record._id,
    record.location.type,
    record.location.value,
    record.location.city || '',
    record.location.country || '',
    record.currentWeather?.temperature || '',
    record.currentWeather?.humidity || '',
    record.currentWeather?.windSpeed || '',
    record.currentWeather?.description || '',
    record.createdAt.toISOString()
  ]);

  const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
  return csvContent;
};

module.exports = { createCsv };
