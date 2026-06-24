# MongoDB Schema Documentation for Weather Application

## 1. WeatherRecord Schema

### Overview
Main schema to store weather data for a specific location at a specific time.

### Schema Definition

#### Location Object
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `type` | String | Yes | Enumeration: `'city'`, `'zip'`, `'coordinates'`, `'landmark'` | Type of location query used |
| `value` | String | Yes | Trimmed, max 255 chars | Original query value |
| `coordinates.lat` | Number | No | Min: -90, Max: 90 | Latitude in decimal degrees |
| `coordinates.lon` | Number | No | Min: -180, Max: 180 | Longitude in decimal degrees |
| `city` | String | No | Trimmed, max 100 chars | City name |
| `country` | String | No | Trimmed, max 100 chars | Country name |
| `countryCode` | String | No | Trimmed, max 10 chars | ISO 3166-1 alpha-2 country code |
| `timezone` | String | No | - | Timezone identifier (e.g., 'America/New_York') |

#### Current Weather Object
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `temperature` | Number | No | Min: -100°C, Max: 60°C | Current temperature in °C |
| `feelsLike` | Number | No | Min: -100°C, Max: 60°C | "Feels like" temperature in °C |
| `humidity` | Number | No | Min: 0%, Max: 100% | Relative humidity in % |
| `pressure` | Number | No | Min: 800 hPa, Max: 1100 hPa | Atmospheric pressure in hPa |
| `windSpeed` | Number | No | Min: 0 m/s, Max: 200 m/s | Wind speed in m/s |
| `windDirection` | Number | No | Min: 0°, Max: 360° | Wind direction in degrees |
| `description` | String | No | Trimmed, max 200 chars | Weather condition description |
| `icon` | String | No | Trimmed | Weather icon code |
| `visibility` | Number | No | Min: 0 m, Max: 100000 m | Visibility in meters |
| `cloudCover` | Number | No | Min: 0%, Max: 100% | Cloud cover percentage |
| `uvIndex` | Number | No | Min: 0, Max: 15 | UV index |
| `dewPoint` | Number | No | - | Dew point temperature in °C |

#### Forecast Array
Each element in forecast array has:
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `date` | Date | Yes | - | Forecast date and time |
| `temperature.min` | Number | No | Min: -100°C, Max: 60°C | Minimum temperature |
| `temperature.max` | Number | No | Min: -100°C, Max: 60°C | Maximum temperature |
| `temperature.day` | Number | No | Min: -100°C, Max: 60°C | Day temperature |
| `temperature.night` | Number | No | Min: -100°C, Max: 60°C | Night temperature |
| `humidity` | Number | No | Min: 0%, Max: 100% | Humidity % |
| `pressure` | Number | No | Min: 800 hPa, Max: 1100 hPa | Pressure hPa |
| `windSpeed` | Number | No | Min: 0 m/s, Max: 200 m/s | Wind speed |
| `precipitation` | Number | No | Min: 0 | Precipitation amount |
| `pop` | Number | No | Min: 0%, Max: 100% | Probability of precipitation |
| And more... | - | - | - | - |

#### Date Range Object
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `startDate` | Date | No | - | Start of date range |
| `endDate` | Date | No | Must be >= startDate | End of date range |

#### Other Fields
| Field | Type | Required | Validation | Description |
|-------|------|----------|------------|-------------|
| `source` | String | No | Default: 'OpenWeatherMap' | Weather data source |
| `tags` | [String] | No | Trimmed strings | Tags for categorization |
| `createdAt` | Date | Auto | - | Creation timestamp |
| `updatedAt` | Date | Auto | - | Last update timestamp |

---

## 2. Indexes

| Index | Type | Purpose |
|-------|------|---------|
| `{ 'location.value': 1, createdAt: -1 }` | Compound | Fast queries by location value sorted by date |
| `{ 'location.coordinates.lat': 1, 'location.coordinates.lon': 1 }` | Compound | Geospatial queries (can be upgraded to 2dsphere) |
| `{ 'location.city': 1, 'location.country': 1 }` | Compound | Queries by city and country |
| `{ createdAt: -1 }` | Single | Sort by creation date |
| `{ tags: 1 }` | Single | Tag-based queries |

---

## 3. Virtual Fields

| Virtual Field | Type | Description |
|---------------|------|-------------|
| `location.coordinatesString` | String | Formatted coordinates string (e.g., "40.7128, -74.0060") |
| `currentWeatherSummary` | String | Short summary of current weather |

---

## 4. Example Records

### Example 1: Weather Record for New York City (City Search)
```javascript
{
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
    }
  ],
  dateRange: {
    startDate: new Date('2026-06-20T00:00:00Z'),
    endDate: new Date('2026-06-25T23:59:59Z')
  },
  source: 'OpenWeatherMap',
  tags: ['new-york', 'summer', 'outdoor']
}
```

### Example 2: Weather Record for London (Zip Code Search)
```javascript
{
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
}
```

### Example 3: Weather Record by Coordinates
```javascript
{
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
}
```

---

## 5. Validation Rules Summary

- **Location Type**: Must be one of `city`, `zip`, `coordinates`, `landmark`
- **Temperature Range**: -100°C to 60°C
- **Humidity**: 0-100%
- **Wind Speed**: 0-200 m/s
- **UV Index**: 0-15
- **Date Range**: `endDate` must be >= `startDate`
- **Coordinates**: Latitude (-90 to 90), Longitude (-180 to 180)

---

## 6. Usage Examples

### Create a Record
```javascript
const newRecord = await WeatherRecord.create({
  location: {
    type: 'city',
    value: 'Tokyo',
    coordinates: { lat: 35.6762, lon: 139.6503 },
    city: 'Tokyo',
    country: 'Japan'
  },
  currentWeather: {
    temperature: 28.5,
    humidity: 70,
    pressure: 1012,
    description: 'clear sky'
  }
});
```

### Query Records
```javascript
// Find records by city
const records = await WeatherRecord.find({ 'location.city': 'New York' })
  .sort({ createdAt: -1 })
  .limit(10);

// Find records by date range
const dateRecords = await WeatherRecord.find({
  createdAt: {
    $gte: new Date('2026-01-01'),
    $lte: new Date('2026-12-31')
  }
});
```

