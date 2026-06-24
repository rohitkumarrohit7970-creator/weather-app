const axios = require('axios');

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const getCurrentWeather = async (params) => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        ...params,
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric'
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch current weather');
  }
};

const getForecast = async (params) => {
  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        ...params,
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric'
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch forecast');
  }
};

module.exports = {
  getCurrentWeather,
  getForecast
};
