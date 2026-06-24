# Weather App API Documentation

## Base URL
```
http://localhost:5001/api
```

## Health Check
### GET /health
Check if the API is running.

**Response:**
```json
{
  "success": true,
  "message": "Weather App API is running!",
  "timestamp": "2026-06-24T10:00:00.000Z"
}
```

---

## Weather Endpoints

### GET /weather/current
Get current weather for a location.

**Query Parameters:**
| Parameter | Type   | Required | Description                                      |
|-----------|--------|----------|-------------------------------------------------|
| type      | string | Yes      | Location type (city, zip, coordinates, landmark) |
| value     | string | Yes      | Location value                                  |

**Location Types:**
- `city`: City name (e.g., "London")
- `zip`: Zip code (e.g., "10001")
- `coordinates`: Lat, Lon (e.g., "51.5074,-0.1278")
- `landmark`: Landmark name (e.g., "Eiffel Tower")

**Request Example:**
```http
GET /api/weather/current?type=city&value=London
```

**Response Example (200 OK):**
```json
{
  "location": {
    "type": "city",
    "value": "London",
    "coordinates": {
      "lat": 51.5074,
      "lon": -0.1278
    },
    "city": "London",
    "country": "GB"
  },
  "currentWeather": {
    "temperature": 18.5,
    "feelsLike": 17.2,
    "humidity": 65,
    "pressure": 1013,
    "windSpeed": 5.2,
    "windDirection": 180,
    "description": "clear sky",
    "icon": "01d",
    "visibility": 10000,
    "cloudCover": 10,
    "uvIndex": 5
  },
  "provider": "open-meteo"
}
```

---

### GET /weather/forecast
Get 5-day weather forecast for a location.

**Query Parameters:**
| Parameter | Type   | Required | Description                                      |
|-----------|--------|----------|-------------------------------------------------|
| type      | string | Yes      | Location type (city, zip, coordinates, landmark) |
| value     | string | Yes      | Location value                                  |

**Request Example:**
```http
GET /api/weather/forecast?type=city&value=New York
```

**Response Example (200 OK):**
```json
{
  "location": {
    "type": "city",
    "value": "New York",
    "coordinates": {
      "lat": 40.7128,
      "lon": -74.0060
    },
    "city": "New York",
    "country": "US"
  },
  "forecast": [
    {
      "date": "2026-06-24T12:00:00.000Z",
      "temperature": {
        "min": 15.2,
        "max": 25.8,
        "day": 22.1,
        "night": 16.5
      },
      "humidity": 60,
      "pressure": 1015,
      "windSpeed": 4.5,
      "description": "partly cloudy",
      "icon": "02d",
      "precipitation": 0.1
    }
  ],
  "provider": "open-meteo"
}
```

---

### GET /weather/current/location
Get current weather by coordinates.

**Query Parameters:**
| Parameter | Type   | Required | Description |
|-----------|--------|----------|-------------|
| lat       | number | Yes      | Latitude    |
| lon       | number | Yes      | Longitude   |

**Request Example:**
```http
GET /api/weather/current/location?lat=40.7128&lon=-74.0060
```

**Response Example (200 OK):**
Same as `/weather/current` endpoint.

---

## Records Endpoints

### POST /records
Create a new weather record.

**Request Body:**
```json
{
  "location": {
    "type": "city",
    "value": "London",
    "coordinates": {
      "lat": 51.5074,
      "lon": -0.1278
    },
    "city": "London",
    "country": "United Kingdom"
  },
  "currentWeather": {
    "temperature": 18.5,
    "feelsLike": 17.2,
    "humidity": 65,
    "pressure": 1013,
    "windSpeed": 5.2,
    "description": "clear sky",
    "icon": "01d"
  },
  "forecast": [],
  "tags": ["favorites", "work"]
}
```

**Response Example (201 Created):**
```json
{
  "success": true,
  "message": "Record created successfully",
  "data": {
    "_id": "667a12b3c456789012345678",
    "location": {...},
    "currentWeather": {...},
    "createdAt": "2026-06-24T10:00:00.000Z",
    "updatedAt": "2026-06-24T10:00:00.000Z"
  }
}
```

---

### GET /records
Get all weather records (paginated and filterable).

**Query Parameters:**
| Parameter       | Type   | Required | Description                                  |
|-----------------|--------|----------|---------------------------------------------|
| page            | number | No       | Page number (default: 1)                    |
| limit           | number | No       | Items per page (default: 10)                |
| locationValue   | string | No       | Filter by location value                    |
| locationType    | string | No       | Filter by location type                     |
| startDate       | string | No       | Filter by created after date (ISO)          |
| endDate         | string | No       | Filter by created before date (ISO)         |

**Request Example:**
```http
GET /api/records?page=1&limit=10&locationValue=London
```

**Response Example (200 OK):**
```json
{
  "success": true,
  "message": "Records retrieved successfully",
  "data": [
    {
      "_id": "667a12b3c456789012345678",
      "location": {...},
      "currentWeather": {...},
      "createdAt": "2026-06-24T10:00:00.000Z",
      "updatedAt": "2026-06-24T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "totalPages": 10
  }
}
```

---

### GET /records/:id
Get a single weather record by ID.

**Response Example (200 OK):**
```json
{
  "success": true,
  "message": "Record retrieved successfully",
  "data": {
    "_id": "667a12b3c456789012345678",
    "location": {...},
    "currentWeather": {...},
    "createdAt": "2026-06-24T10:00:00.000Z",
    "updatedAt": "2026-06-24T10:00:00.000Z"
  }
}
```

---

### PUT /records/:id
Update a weather record by ID.

**Request Body:**
Same as POST /records, but fields are optional.

**Response Example (200 OK):**
```json
{
  "success": true,
  "message": "Record updated successfully",
  "data": {...}
}
```

---

### DELETE /records/:id
Delete a weather record by ID.

**Response Example (200 OK):**
```json
{
  "success": true,
  "message": "Record deleted successfully"
}
```

---

## Export Endpoints

### GET /export/csv
Export weather records as CSV file.

**Query Parameters:**
| Parameter       | Type   | Required | Description                                  |
|-----------------|--------|----------|---------------------------------------------|
| locationValue   | string | No       | Filter by location value                    |
| locationType    | string | No       | Filter by location type                     |
| startDate       | string | No       | Filter by created after date (ISO)          |
| endDate         | string | No       | Filter by created before date (ISO)         |

**Response:**
- File download with filename: `weather_records.csv`
- Content-Type: `text/csv`

---

### GET /export/json
Export weather records as JSON file.

**Query Parameters:**
Same as `/export/csv`.

**Response:**
- File download with filename: `weather_records.json`
- Content-Type: `application/json`

---

## Validation Endpoints

### POST /validate/location
Validate a location.

**Request Body:**
```json
{
  "type": "city",
  "value": "London"
}
```

**Response Example (200 OK):**
```json
{
  "valid": true,
  "message": "City validated successfully",
  "location": {
    "displayName": "London, UK",
    "coordinates": { "lat": 51.5074, "lon": -0.1278 },
    "city": "London",
    "country": "United Kingdom"
  }
}
```

---

### POST /validate/date-range
Validate a date range.

**Request Body:**
```json
{
  "startDate": "2026-06-01",
  "endDate": "2026-06-30"
}
```

**Response Example (200 OK):**
```json
{
  "valid": true,
  "message": "Date range is valid"
}
```

---

## Geocoding Endpoints

### POST /geo/search
Search for a location using Nominatim.

**Request Body:**
```json
{
  "q": "Eiffel Tower",
  "limit": 5
}
```

**Response Example (200 OK):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "displayName": "Eiffel Tower, Paris, France",
      "coordinates": {
        "lat": 48.8584,
        "lon": 2.2945
      },
      "address": {...},
      "type": "tourism"
    }
  ]
}
```

---

### POST /geo/reverse
Reverse geocode coordinates to an address.

**Request Body:**
```json
{
  "lat": 48.8584,
  "lon": 2.2945
}
```

**Response Example (200 OK):**
```json
{
  "success": true,
  "data": {
    "displayName": "Eiffel Tower, Paris, France",
    "coordinates": { "lat": 48.8584, "lon": 2.2945 },
    "address": {...}
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    "\"type\" must be one of [city, zip, coordinates, landmark]",
    "\"value\" is required"
  ]
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Server error. Please try again later."
}
```

---

## Validation Rules

### Location Validation
- **Type**: Must be one of `city`, `zip`, `coordinates`, `landmark`
- **Value**: Required, non-empty string
- **Coordinates**: Latitude (-90 to 90), Longitude (-180 to 180)

### Weather Record Validation
- **Temperature**: -100°C to 60°C
- **Humidity**: 0% to 100%
- **Pressure**: 800 hPa to 1100 hPa
- **Wind Speed**: 0 to 200 m/s
- **UV Index**: 0 to 15
- **Visibility**: 0 to 100000 meters
- **Date Range**: Start date must be before or equal to end date
