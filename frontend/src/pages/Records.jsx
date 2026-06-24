import { useState, useEffect } from 'react';
import { useRecords } from '../contexts/RecordsContext';
import RecordTable from '../components/RecordTable';
import RecordModal from '../components/RecordModal';
import ExportButtons from '../components/ExportButtons';

function Records() {
  const {
    records,
    pagination,
    loading,
    error,
    fetchRecords,
    createRecord,
    updateRecord,
    deleteRecord,
    setFilter,
    clearError
  } = useRecords();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [dateError, setDateError] = useState(null);

  const validateDateRange = (start, end) => {
    setDateError(null);
    if (start && end) {
      const startDate = new Date(start);
      const endDate = new Date(end);
      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        setDateError('Please enter valid dates');
        return false;
      }
      if (startDate > endDate) {
        setDateError('Start date must be before or equal to end date');
        return false;
      }
    }
    return true;
  };

  useEffect(() => {
    fetchRecords({
      locationValue: searchQuery || undefined,
      startDate: dateRange.start || undefined,
      endDate: dateRange.end || undefined
    });
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setFilter('locationValue', value);
    fetchRecords({
      locationValue: value || undefined,
      startDate: dateRange.start || undefined,
      endDate: dateRange.end || undefined
    });
  };

  const handleDateChange = (field, value) => {
    const newRange = { ...dateRange, [field]: value };
    setDateRange(newRange);
    
    if (validateDateRange(newRange.start, newRange.end)) {
      setFilter(field === 'start' ? 'startDate' : 'endDate', value);
      fetchRecords({
        locationValue: searchQuery || undefined,
        startDate: newRange.start || undefined,
        endDate: newRange.end || undefined
      });
    }
  };

  const handleCreate = () => {
    setEditingRecord(null);
    setIsModalOpen(true);
  };

  const handleEdit = (record) => {
    setEditingRecord(record);
    setIsModalOpen(true);
  };

  const handleSave = async (data, id) => {
    if (id) {
      await updateRecord(id, data);
    } else {
      await createRecord(data);
    }
    fetchRecords({
      locationValue: searchQuery || undefined,
      startDate: dateRange.start || undefined,
      endDate: dateRange.end || undefined
    });
  };

  const handleDeleteConfirm = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      await deleteRecord(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Weather Records
        </h1>
        <button
          onClick={handleCreate}
          className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Record
        </button>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <svg className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-red-800">Error</h3>
                <button
                  onClick={clearError}
                  className="text-red-600 hover:text-red-800 font-medium text-sm"
                >
                  Dismiss
                </button>
              </div>
              <p className="text-red-600 mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search by location..."
              value={searchQuery}
              onChange={handleSearch}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Start Date</label>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => handleDateChange('start', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">End Date</label>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => handleDateChange('end', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {dateError && (
          <div className="mt-4 flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 px-4 py-3 rounded-xl">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span className="text-sm">{dateError}</span>
          </div>
        )}

        {/* Export Buttons */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <ExportButtons
            filters={{
              locationValue: searchQuery || undefined,
              startDate: dateRange.start || undefined,
              endDate: dateRange.end || undefined
            }}
          />
        </div>
      </div>

      {/* Records Table */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600 text-lg">Loading records...</p>
        </div>
      ) : (
        <RecordTable
          records={records}
          onDelete={handleDeleteConfirm}
          onEdit={handleEdit}
        />
      )}

      {/* Pagination */}
      {pagination.total > 0 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <span className="text-gray-600 text-sm sm:text-base">
            Page {pagination.page} of {Math.ceil(pagination.total / pagination.limit)} ({pagination.total} records)
          </span>
        </div>
      )}

      {/* Record Modal */}
      <RecordModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        record={editingRecord}
      />
    </div>
  );
}

export default Records;
