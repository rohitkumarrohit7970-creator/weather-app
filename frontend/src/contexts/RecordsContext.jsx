import React, { createContext, useContext, useState, useCallback } from 'react';
import * as api from '../services/api';

const RecordsContext = createContext();

export const RecordsProvider = ({ children }) => {
  const [records, setRecords] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({});

  const fetchRecords = useCallback(async (queryParams = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getRecords({ ...filters, ...queryParams });
      setRecords(response.data);
      if (response.pagination) {
        setPagination(response.pagination);
      }
      return response;
    } catch (err) {
      setError(err.message || 'Failed to fetch records');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const createRecord = useCallback(async (recordData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.createRecord(recordData);
      await fetchRecords();
      return response;
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to create record');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchRecords]);

  const updateRecord = useCallback(async (id, recordData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.updateRecord(id, recordData);
      await fetchRecords();
      return response;
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to update record');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchRecords]);

  const deleteRecord = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.deleteRecord(id);
      await fetchRecords();
      return response;
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to delete record');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchRecords]);

  const setFilter = useCallback((key, value) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      if (value === undefined || value === null || value === '') {
        delete newFilters[key];
      } else {
        newFilters[key] = value;
      }
      return newFilters;
    });
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({});
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value = {
    records,
    pagination,
    loading,
    error,
    filters,
    fetchRecords,
    createRecord,
    updateRecord,
    deleteRecord,
    setFilter,
    clearFilters,
    clearError
  };

  return (
    <RecordsContext.Provider value={value}>
      {children}
    </RecordsContext.Provider>
  );
};

export const useRecords = () => {
  const context = useContext(RecordsContext);
  if (!context) {
    throw new Error('useRecords must be used within RecordsProvider');
  }
  return context;
};
