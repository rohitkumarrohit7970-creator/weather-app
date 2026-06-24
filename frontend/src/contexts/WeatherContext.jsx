import React, { createContext, useContext, useState, useCallback } from 'react';
import * as api from '../services/api';

const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCurrentWeather = useCallback(async (type, value) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getCurrentWeather(type, value);
      setCurrentWeather(data);
      return data;
    } catch (err) {
      setError(err.message || 'Failed to fetch weather');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchForecast = useCallback(async (type, value) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getForecast(type, value);
      setForecast(data);
      return data;
    } catch (err) {
      setError(err.message || 'Failed to fetch forecast');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchByLocation = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getCurrentWeatherByLocation(lat, lon);
      setCurrentWeather(data);
      return data;
    } catch (err) {
      setError(err.message || 'Failed to fetch weather');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value = {
    currentWeather,
    forecast,
    loading,
    error,
    fetchCurrentWeather,
    fetchForecast,
    fetchByLocation,
    clearError,
    setError
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeather must be used within WeatherProvider');
  }
  return context;
};
