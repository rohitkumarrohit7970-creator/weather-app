# Open-Meteo Integration

## Overview
This app now supports Open-Meteo as a weather provider alongside OpenWeatherMap! Open-Meteo is free and doesn't require an API key!

## Files Created/Updated
1. `utils/openMeteoService.js` - Open-Meteo service layer
2. `controllers/weatherController.js` - Updated to support multiple providers
3. `.env` - Added WEATHER_PROVIDER option

## Features
- ✅ Current weather data
- ✅ 5-day forecast
- ✅ Response normalization to match OpenWeatherMap format
- ✅ Automatic fallback between providers
- ✅ WMO weather code mapping
- ✅ Weather icon mapping

## Configuration
Add to your .env file:
```
WEATHER_PROVIDER=open-meteo # or 'openweathermap'
```

## Service Functions
- `getCurrentWeather(lat, lon, options)`: Get current weather from Open-Meteo
- `get5DayForecast(lat, lon, options)`: Get 5-day forecast from Open-Meteo
- `searchLocation(name)`: Search for locations using Open-Meteo geocoding

## Weather Code Mapping
WMO weather codes mapped to standard descriptions and icon codes.

## Provider Fallback
If primary provider fails, it automatically tries the other one!

## Error Handling
- Full error logging
- Graceful fallback
- Descriptive error messages

## Response Format
Responses are normalized to match the same format as OpenWeatherMap, so your frontend doesn't need changes!
