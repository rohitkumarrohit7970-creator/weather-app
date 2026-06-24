const { getCurrentWeather: getCurrentWeatherOWM, getForecast: getForecastOWM } = require('../utils/weatherApi');
const openMeteoService = require('../utils/openMeteoService');
const geocodingService = require('../utils/geocoding');
const geoUtils = require('../utils/geoUtils');
const logger = require('../config/logger');

const WEATHER_PROVIDER = process.env.WEATHER_PROVIDER || 'open-meteo';

const getLocationData = async (type, value) => {
  try {
    if (type === 'city' || type === 'landmark') {
      const geocoded = await geocodingService.search(value, { limit: 1 });
      if (geocoded && geocoded.length > 0) {
        return {
          lat: geocoded[0].coordinates.lat,
          lon: geocoded[0].coordinates.lon,
          city: geocoded[0].address?.city || geocoded[0].address?.town || geocoded[0].address?.village || geocoded[0].displayName.split(',')[0],
          country: geocoded[0].address?.country || '',
          displayName: geocoded[0].displayName
        };
      }
    } else if (type === 'zip') {
      const geocoded = await geocodingService.search(value, { limit: 1 });
      if (geocoded && geocoded.length > 0) {
        return {
          lat: geocoded[0].coordinates.lat,
          lon: geocoded[0].coordinates.lon,
          city: geocoded[0].address?.city || geocoded[0].displayName.split(',')[0],
          country: geocoded[0].address?.country || '',
          displayName: geocoded[0].displayName
        };
      }
    } else if (type === 'coordinates') {
      const [lat, lon] = value.split(',').map(coord => parseFloat(coord.trim()));
      if (!geoUtils.isCoordinateValid(lat, lon)) {
        throw new Error('Invalid coordinates');
      }
      // Skip reverse geocoding for speed - return coordinates immediately
      return {
        lat, lon, city: 'Current Location', country: '', displayName: `${lat}, ${lon}` };
    }
    throw new Error('Unable to find location');
  } catch (error) {
    logger.warn(`Location lookup failed: ${error.message}`);
    throw error;
  }
};

const formatCurrentWeather = (data) => ({
  temperature: data.main.temp,
  feelsLike: data.main.feels_like,
  humidity: data.main.humidity,
  pressure: data.main.pressure,
  windSpeed: data.wind.speed,
  windDirection: data.wind.deg,
  description: data.weather[0].description,
  icon: data.weather[0].icon,
  visibility: data.visibility,
  cloudCover: data.clouds.all,
  uvIndex: 0
});

const formatForecast = (data) => {
  const dailyData = [];
  for (let i = 0; i < data.list.length; i += 8) {
    const item = data.list[i];
    dailyData.push({
      date: new Date(item.dt * 1000),
      temperature: {
        min: item.main.temp_min,
        max: item.main.temp_max,
        day: item.main.temp,
        night: item.main.temp
      },
      humidity: item.main.humidity,
      pressure: item.main.pressure,
      windSpeed: item.wind.speed,
      description: item.weather[0].description,
      icon: item.weather[0].icon,
      precipitation: item.pop
    });
  }
  return dailyData.slice(0, 5);
};

const fetchWeatherData = async (params, type, locationData) => {
  try {
    // Always try Open-Meteo first if we have coordinates
    if (locationData && locationData.lat && locationData.lon) {
      logger.info(`Using Open-Meteo for weather`);
      const data = await openMeteoService.getCurrentWeather(locationData.lat, locationData.lon);
      // If we have city/country from geocoding, override the data
      if (locationData.city) data.name = locationData.city;
      if (locationData.country) data.sys.country = locationData.country;
      return {
        provider: 'open-meteo',
        data
      };
    } else {
      logger.info(`Using OpenWeatherMap for weather`);
      const data = await getCurrentWeatherOWM(params);
      return {
        provider: 'openweathermap',
        data
      };
    }
  } catch (error) {
    logger.warn(`Primary weather provider failed: ${error.message}`);
    // Fallback to other provider if possible
    try {
      if (locationData && locationData.lat && locationData.lon) {
        logger.info(`Falling back to OpenWeatherMap for weather`);
        const data = await getCurrentWeatherOWM({ lat: locationData.lat, lon: locationData.lon });
        return { provider: 'openweathermap', data };
      }
      throw new Error('No fallback available');
    } catch (fallbackError) {
      throw new Error(`Weather fetch failed: ${fallbackError.message}`);
    }
  }
};

const fetchForecastData = async (params, locationData) => {
  try {
    // Always try Open-Meteo first if we have coordinates
    if (locationData && locationData.lat && locationData.lon) {
      logger.info(`Using Open-Meteo for forecast`);
      const data = await openMeteoService.get5DayForecast(locationData.lat, locationData.lon);
      if (locationData.city) data.city.name = locationData.city;
      if (locationData.country) data.city.country = locationData.country;
      return { provider: 'open-meteo', data };
    } else {
      logger.info(`Using OpenWeatherMap for forecast`);
      const data = await getForecastOWM(params);
      return { provider: 'openweathermap', data };
    }
  } catch (error) {
    logger.warn(`Primary forecast provider failed: ${error.message}`);
    try {
      if (locationData && locationData.lat && locationData.lon) {
        const data = await getForecastOWM({ lat: locationData.lat, lon: locationData.lon });
        return { provider: 'openweathermap', data };
      }
      throw new Error('No fallback available');
    } catch (fallbackError) {
      throw new Error(`Forecast fetch failed: ${fallbackError.message}`);
    }
  }
};

const getCurrentWeatherHandler = async (req, res, next) => {
  try {
    const { type, value } = req.query;
    
    const locationData = await getLocationData(type, value);

    const { provider: usedProvider, data } = await fetchWeatherData({}, type, locationData);

    const formatted = {
      location: {
        type,
        value,
        coordinates: {
          lat: data.coord.lat,
          lon: data.coord.lon
        },
        city: data.name,
        country: data.sys.country
      },
      currentWeather: formatCurrentWeather(data),
      provider: usedProvider
    };
    
    logger.info(`Weather fetched for: ${type} - ${value} (provider: ${usedProvider})`);
    res.status(200).json(formatted);
  } catch (error) {
    logger.error(`Weather fetch failed: ${error.message}`);
    next(error);
  }
};

const getForecastHandler = async (req, res, next) => {
  try {
    const { type, value } = req.query;
    
    const locationData = await getLocationData(type, value);

    const { provider: usedProvider, data } = await fetchForecastData({}, locationData);

    const formatted = {
      location: {
        type,
        value,
        coordinates: {
          lat: data.city.coord.lat,
          lon: data.city.coord.lon
        },
        city: data.city.name,
        country: data.city.country
      },
      forecast: formatForecast(data),
      provider: usedProvider
    };
    
    logger.info(`Forecast fetched for: ${type} - ${value} (provider: ${usedProvider})`);
    res.status(200).json(formatted);
  } catch (error) {
    logger.error(`Forecast fetch failed: ${error.message}`);
    next(error);
  }
};

const getCurrentWeatherByLocationHandler = async (req, res, next) => {
  try {
    const { lat, lon } = req.query;
    const locationData = await getLocationData('coordinates', `${lat},${lon}`);

    const { provider: usedProvider, data } = await fetchWeatherData({}, 'coordinates', locationData);
    
    const formatted = {
      location: {
        type: 'coordinates',
        value: `${lat},${lon}`,
        coordinates: {
          lat: data.coord.lat,
          lon: data.coord.lon
        },
        city: data.name,
        country: data.sys.country
      },
      currentWeather: formatCurrentWeather(data),
      provider: usedProvider
    };
    
    logger.info(`Weather fetched for coordinates: ${lat}, ${lon} (provider: ${usedProvider})`);
    res.status(200).json(formatted);
  } catch (error) {
    logger.error(`Weather fetch by coordinates failed: ${error.message}`);
    next(error);
  }
};

module.exports = {
  getCurrentWeatherHandler,
  getForecastHandler,
  getCurrentWeatherByLocationHandler
};
