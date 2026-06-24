import { useState } from 'react';
import { exportCsv, exportJson } from '../services/api';

function ExportButtons({ filters = {} }) {
  const [exporting, setExporting] = useState(null); // 'csv' or 'json' or null
  const [error, setError] = useState(null);

  const handleExport = async (type) => {
    setExporting(type);
    setError(null);
    try {
      const blob = await (type === 'csv' ? exportCsv(filters) : exportJson(filters));
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const timestamp = new Date().toISOString().split('T')[0];
      a.download = `weather_records_${timestamp}.${type}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error(`Export ${type} failed`, err);
      setError(`Failed to export ${type.toUpperCase()}`);
    } finally {
      setExporting(null);
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-start gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          {error}
        </div>
      )}
      
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => handleExport('csv')}
          disabled={exporting !== null}
          className={`w-full sm:w-auto flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-200 text-sm sm:text-base ${
            exporting === 'csv'
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white hover:shadow-xl'
          }`}
        >
          {exporting === 'csv' ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Exporting...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m0 0V6m0 9l-3-3m3 3l3-3M12 3h9a1 1 0 011 1v16a1 1 0 01-1 1H3a1 1 0 01-1-1V4a1 1 0 011-1h9" />
              </svg>
              Export CSV
            </>
          )}
        </button>
        
        <button
          onClick={() => handleExport('json')}
          disabled={exporting !== null}
          className={`w-full sm:w-auto flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-200 text-sm sm:text-base ${
            exporting === 'json'
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white hover:shadow-xl'
          }`}
        >
          {exporting === 'json' ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Exporting...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m0 0V6m0 9l-3-3m3 3l3-3M12 3h9a1 1 0 011 1v16a1 1 0 01-1 1H3a1 1 0 01-1-1V4a1 1 0 011-1h9" />
              </svg>
              Export JSON
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default ExportButtons;