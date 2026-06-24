import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Records from './pages/Records';
import { WeatherProvider } from './contexts/WeatherContext';
import { RecordsProvider } from './contexts/RecordsContext';

function App() {
  return (
    <BrowserRouter>
      <WeatherProvider>
        <RecordsProvider>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/records" element={<Records />} />
            </Routes>
          </MainLayout>
        </RecordsProvider>
      </WeatherProvider>
    </BrowserRouter>
  );
}

export default App;
