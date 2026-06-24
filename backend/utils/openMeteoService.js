const axios = require('axios');
const logger = require('../config/logger');

const OPEN_METEO_BASE_URL = 'https://api.open-meteo.com/v1';

class OpenMeteoService {
  constructor() {
    this.client = axios.create({
      baseURL: OPEN_METEO_BASE_URL,
      timeout: 10000
    });
  }

  async getCurrentWeather(lat, lon, options = {}) {
    try {
      logger.debug(`Fetching current weather from Open-Meteo: ${lat}, ${lon}`);
      
      const params = {
        latitude: lat,
        longitude: lon,
        current: [
          'temperature_2m', 
          'relative_humidity_2m', 
          'apparent_temperature',
          'precipitation',
          'weather_code',
          'wind_speed_10m',
          'wind_direction_10m',
          'cloud_cover',
          'pressure_msl',
          'visibility'
        ],
        timezone: 'auto',
        ...options
      };

      const response = await this.client.get('/forecast', { params });

      return this.normalizeCurrentWeather(response.data);
    } catch (error) {
      logger.error('Open-Meteo current weather fetch failed', {
        lat, lon,
        error: error.message,
        response: error.response?.data
      });
      throw new Error(`Open-Meteo current weather failed: ${error.message}`);
    }
  }

  async get5DayForecast(lat, lon, options = {}) {
    try {
      logger.debug(`Fetching 5-day forecast from Open-Meteo: ${lat}, ${lon}`);

      const params = {
        latitude: lat,
        longitude: lon,
        daily: [
          'weather_code',
          'temperature_2m_max',
          'temperature_2m_min',
          'temperature_2m_mean',
          'apparent_temperature_max',
          'apparent_temperature_min',
          'precipitation_sum',
          'precipitation_probability_max',
          'wind_speed_10m_max',
          'wind_direction_10m_dominant',
          'relative_humidity_2m_mean',
          'pressure_msl_mean',
          'cloud_cover_mean'
        ],
        timezone: 'auto',
        forecast_days: 5,
        ...options
      };

      const response = await this.client.get('/forecast', { params });

      return this.normalize5DayForecast(response.data);
    } catch (error) {
      logger.error('Open-Meteo forecast fetch failed', {
        lat, lon,
        error: error.message,
        response: error.response?.data
      });
      throw new Error(`Open-Meteo forecast failed: ${error.message}`);
    }
  }

  // Map WMO weather codes to descriptions (simplified)
  getWeatherDescription(code) {
    const descriptions = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Foggy',
      48: 'Depositing rime fog',
      51: 'Light drizzle',
      53: 'Drizzle',
      55: 'Heavy drizzle',
      56: 'Freezing drizzle',
      57: 'Freezing drizzle',
      61: 'Light rain',
      63: 'Rain',
      65: 'Heavy rain',
      66: 'Freezing rain',
      67: 'Freezing rain',
      71: 'Light snow',
      73: 'Snow',
      75: 'Heavy snow',
      77: 'Snow grains',
      80: 'Rain showers',
      81: 'Rain showers',
      82: 'Violent rain showers',
      85: 'Snow showers',
      86: 'Heavy snow showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with hail',
      99: 'Thunderstorm with heavy hail'
    };

    return descriptions[code] || 'Unknown weather';
  }

  getIconCodeFromWeatherCode(code) {
    if (code === 0) return '01d'; // Clear sky
    if (code === 1) return '02d'; // Mostly clear
    if (code === 2) return '03d'; // Partly cloudy
    if (code === 3) return '04d'; // Overcast
    if (code >= 45 && code <= 48) return '50d'; // Fog
    if (code >= 51 && code <= 57) return '09d'; // Drizzle
    if (code >= 61 && code <= 67) return '10d'; // Rain
    if (code >= 71 && code <= 77) return '13d'; // Snow
    if (code >= 80 && code <= 82) return '09d'; // Showers
    if (code >= 85 && code <= 86) return '13d'; // Snow showers
    if (code >= 95) return '11d'; // Thunderstorm
    return '01d';
  }

  normalizeCurrentWeather(data) {
    const current = data.current;
    const coords = { lat: data.latitude, lon: data.longitude };

    return {
      coord: coords,
      weather: [{
        id: current.weather_code,
        main: this.getWeatherDescription(current.weather_code),
        description: this.getWeatherDescription(current.weather_code).toLowerCase(),
        icon: this.getIconCodeFromWeatherCode(current.weather_code)
      }],
      base: 'open-meteo',
      main: {
        temp: current.temperature_2m,
        feels_like: current.apparent_temperature,
        pressure: current.pressure_msl,
        humidity: current.relative_humidity_2m,
        temp_min: current.temperature_2m - 2,
        temp_max: current.temperature_2m + 2
      },
      visibility: current.visibility * 1000, // km to m
      wind: {
        speed: current.wind_speed_10m,
        deg: current.wind_direction_10m
      },
      clouds: {
        all: current.cloud_cover
      },
      dt: Math.floor(Date.now() / 1000),
      sys: {
        type: 1,
        id: 0,
        country: '',
        sunrise: 0,
        sunset: 0
      },
      timezone: data.timezone,
      id: Math.floor(Math.random() * 1000000),
      name: data.timezone?.split('/')[1] || 'Location',
      cod: 200
    };
  }

  normalize5DayForecast(data) {
    const daily = data.daily;
    const city = {
      id: Math.floor(Math.random() * 1000000),
      name: data.timezone?.split('/')[1] || 'Location',
      coord: { lat: data.latitude, lon: data.longitude },
      country: '',
      population: 0,
      timezone: 0,
      sunrise: 0,
      sunset: 0
    };

    const list = daily.time.map((date, index) => ({
      dt: new Date(date).getTime() / 1000,
      main: {
        temp: daily.temperature_2m_mean[index],
        feels_like: (daily.apparent_temperature_max[index] + daily.apparent_temperature_min[index]) / 2,
        temp_min: daily.temperature_2m_min[index],
        temp_max: daily.temperature_2m_max[index],
        pressure: daily.pressure_msl_mean[index],
        humidity: daily.relative_humidity_2m_mean[index]
      },
      weather: [{
        id: daily.weather_code[index],
        main: this.getWeatherDescription(daily.weather_code[index]),
        description: this.getWeatherDescription(daily.weather_code[index]).toLowerCase(),
        icon: this.getIconCodeFromWeatherCode(daily.weather_code[index])
      }],
      clouds: {
        all: daily.cloud_cover_mean[index]
      },
      wind: {
        speed: daily.wind_speed_10m_max[index],
        deg: daily.wind_direction_10m_dominant[index]
      },
      visibility: 10000,
      pop: daily.precipitation_probability_max[index] / 100,
      sys: { pod: 'd' },
      dt_txt: date
    }));

    return {
      cod: '200',
      message: 0,
      cnt: list.length,
      list,
      city
    };
  }

  async searchLocation(name) {
    try {
      const params = {
        name: name,
        count: 5,
        format: 'json'
      };

      const response = await axios.get('https://geocoding-api.open-meteo.com/v1/search', { params });
      return response.data?.results || [];
    } catch (error) {
      logger.error('Open-Meteo geocoding failed', { name, error: error.message });
      throw new Error('Location search failed');
    }
  }
}

module.exports = new OpenMeteoService();
