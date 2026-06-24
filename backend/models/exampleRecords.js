const WeatherRecord = require('./WeatherRecord');

// Example 1: New York City
const example1 = {
  location: {
    type: 'city',
    value: 'New York',
    coordinates: { lat: 40.7128, lon: -74.0060 },
    city: 'New York',
    country: 'United States',
    countryCode: 'US',
    timezone: 'America/New_York'
  },
  currentWeather: {
    temperature: 22.5,
    feelsLike: 21.3,
    humidity: 65,
    pressure: 1013,
    windSpeed: 5.2,
    windDirection: 180,
    description: 'broken clouds',
    icon: '04d',
    visibility: 10000,
    cloudCover: 75,
    uvIndex: 4,
    dewPoint: 15.2
  },
  forecast: [
    {
      date: new Date('2026-06-25T00:00:00Z'),
      temperature: {
        min: 18.2,
        max: 26.5,
        day: 23.1,
        night: 19.5,
        eve: 24.8,
        morn: 18.5
      },
      humidity: 70,
      pressure: 1015,
      windSpeed: 6.1,
      description: 'light rain',
      icon: '10d',
      pop: 35,
      rain: 2.5
    },
    {
      date: new Date('2026-06-26T00:00:00Z'),
      temperature: {
        min: 20.1,
        max: 28.3,
        day: 25.5,
        night: 21.8
      },
      humidity: 60,
      pressure: 1012,
      windSpeed: 4.8,
      description: 'partly cloudy',
      icon: '02d',
      pop: 10
    },
    {
      date: new Date('2026-06-27T00:00:00Z'),
      temperature: {
        min: 19.5,
        max: 27.1,
        day: 24.8,
        night: 20.9
      },
      humidity: 62,
      pressure: 1014,
      windSpeed: 5.5,
      description: 'sunny',
      icon: '01d',
      pop: 0
    }
  ],
  dateRange: {
    startDate: new Date('2026-06-20T00:00:00Z'),
    endDate: new Date('2026-06-27T23:59:59Z')
  },
  source: 'OpenWeatherMap',
  tags: ['new-york', 'summer', 'outdoor']
};

// Example 2: London (Zip Code)
const example2 = {
  location: {
    type: 'zip',
    value: 'SW1A 1AA',
    coordinates: { lat: 51.5033, lon: -0.1276 },
    city: 'London',
    country: 'United Kingdom',
    countryCode: 'GB',
    timezone: 'Europe/London'
  },
  currentWeather: {
    temperature: 17.8,
    feelsLike: 16.9,
    humidity: 78,
    pressure: 1018,
    windSpeed: 4.8,
    windDirection: 225,
    description: 'overcast clouds',
    icon: '04n',
    visibility: 8000,
    cloudCover: 90,
    uvIndex: 1
  },
  forecast: [
    {
      date: new Date('2026-06-25T00:00:00Z'),
      temperature: { min: 15, max: 20, day: 18.5, night: 16 },
      humidity: 75,
      pressure: 1016,
      windSpeed: 5.5,
      description: 'light drizzle',
      icon: '09d',
      pop: 60
    }
  ],
  tags: ['london', 'uk']
};

// Example 3: Coordinates (Paris)
const example3 = {
  location: {
    type: 'coordinates',
    value: '48.8566, 2.3522',
    coordinates: { lat: 48.8566, lon: 2.3522 },
    city: 'Paris',
    country: 'France',
    countryCode: 'FR',
    timezone: 'Europe/Paris'
  },
  currentWeather: {
    temperature: 25.3,
    feelsLike: 24.8,
    humidity: 55,
    pressure: 1010,
    windSpeed: 3.2,
    windDirection: 90,
    description: 'sunny',
    icon: '01d',
    visibility: 10000,
    cloudCover: 10,
    uvIndex: 8
  },
  tags: ['paris', 'france', 'tourism']
};

// Helper function to insert all examples
const insertExampleRecords = async () => {
  try {
    await WeatherRecord.deleteMany({});
    console.log('Cleared existing records');

    const records = await WeatherRecord.create([example1, example3]);
    console.log(`Successfully inserted ${records.length} example records!`);
    console.log('Example record IDs:');
    records.forEach(record => console.log(`- ${record._id}`));
  } catch (error) {
    console.error('Error inserting example records:', error);
  }
};

module.exports = {
  example1,
  example2,
  example3,
  insertExampleRecords
};

if (require.main === module) {
  console.log('This file contains example weather records');
  console.log('Use insertExampleRecords() in your code to insert them');
}
