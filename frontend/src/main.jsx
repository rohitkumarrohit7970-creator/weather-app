import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { WeatherProvider } from './contexts/WeatherContext';
import { RecordsProvider } from './contexts/RecordsContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WeatherProvider>
      <RecordsProvider>
        <App />
      </RecordsProvider>
    </WeatherProvider>
  </React.StrictMode>
);
