# Weather App - Complete Architecture Design

## 1. System Architecture Overview

### High-Level Architecture
```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│   Frontend      │         │   Backend API   │         │   Database      │
│   (React + Vite)│◄───────►│  (Express.js)   │◄───────►│  (MongoDB Atlas)│
└─────────────────┘         └────────┬────────┘         └─────────────────┘
                                     │
                                     ▼
                              ┌───────────────┐
                              │ Weather APIs  │
                              │ (OpenWeather) │
                              └───────────────┘
```

### Technology Stack
- **Frontend**: React.js (Vite), Tailwind CSS, Axios
- **Backend**: Node.js, Express.js, MongoDB Atlas
- **Weather Data**: OpenWeatherMap API
- **Optional**: Google Maps API

---

## 2. MongoDB Schema Design

### 2.1 Weather Record Schema
```javascript
const weatherRecordSchema = new mongoose.Schema({
  location: {
    type: {
      type: String,
      enum: ['city', 'zip', 'coordinates', 'landmark'],
      required: true
    },
    value: {
      type: String,
      required: true
    },
    coordinates: {
      lat: Number,
      lon: Number
    },
    city: String,
    country: String
  },
  currentWeather: {
    temperature: Number,
    feelsLike: Number,
    humidity: Number,
    pressure: Number,
    windSpeed: Number,
    windDirection: Number,
    description: String,
    icon: String,
    visibility: Number,
    cloudCover: Number,
    uvIndex: Number
  },
  forecast: [{
    date: Date,
    temperature: {
      min: Number,
      max: Number,
      day: Number,
      night: Number
    },
    humidity: Number,
    pressure: Number,
    windSpeed: Number,
    description: String,
    icon: String,
    precipitation: Number
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

weatherRecordSchema.index({ 'location.value': 1, 'createdAt': -1 });
weatherRecordSchema.index({ 'location.coordinates.lat': 1, 'location.coordinates.lon': 1 });

const WeatherRecord = mongoose.model('WeatherRecord', weatherRecordSchema);
```

---

## 3. RESTful API Endpoints Design

### 3.1 Weather Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/weather/current` | Get current weather by location |
| GET    | `/api/weather/forecast` | Get 5-day forecast by location |
| GET    | `/api/weather/current/location` | Get current weather by user's coordinates |

### 3.2 Record Management Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/api/records` | Create a new weather record |
| GET    | `/api/records` | Get all weather records (with pagination) |
| GET    | `/api/records/:id` | Get a single record by ID |
| PUT    | `/api/records/:id` | Update a weather record |
| DELETE | `/api/records/:id` | Delete a weather record |
| GET    | `/api/records/export/csv` | Export records to CSV |
| GET    | `/api/records/export/json` | Export records to JSON |

### 3.3 Validation Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST   | `/api/validate/location` | Validate location input |
| POST   | `/api/validate/date-range` | Validate date range |

---

## 4. Frontend Pages & Components

### 4.1 Pages
1. **Home Page** (`/`)
   - Search bar for location input
   - Quick access to user location weather
   - Recent weather records

2. **Current Weather Page** (`/current`)
   - Displays detailed current weather
   - Weather icons and animations
   - Additional weather metrics

3. **Forecast Page** (`/forecast`)
   - 5-day forecast display
   - Daily temperature ranges
   - Weather icons and descriptions

4. **Records Page** (`/records`)
   - List of saved weather records
   - CRUD operations interface
   - Export buttons (CSV/JSON)
   - Date range filter

### 4.2 Components
- `SearchBar.jsx` - Location search input
- `WeatherCard.jsx` - Display weather information
- `ForecastCard.jsx` - Single day forecast
- `LocationButton.jsx` - Get user location
- `RecordTable.jsx` - Display records table
- `ExportButtons.jsx` - CSV/JSON export

---

## 5. Folder Structure

### Backend Structure
```
backend/
├── config/
│   └── db.js
├── controllers/
│   ├── weatherController.js
│   ├── recordController.js
│   └── validationController.js
├── models/
│   └── WeatherRecord.js
├── routes/
│   ├── weatherRoutes.js
│   ├── recordRoutes.js
│   └── validationRoutes.js
├── middleware/
│   ├── errorHandler.js
│   └── validator.js
├── utils/
│   ├── weatherApi.js
│   ├── csvExport.js
│   └── jsonExport.js
├── .env
├── package.json
└── server.js
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── WeatherCard.jsx
│   │   ├── ForecastCard.jsx
│   │   ├── LocationButton.jsx
│   │   ├── RecordTable.jsx
│   │   └── ExportButtons.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── CurrentWeather.jsx
│   │   ├── Forecast.jsx
│   │   └── Records.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 6. Data Flow & API Flow

### 6.1 Data Flow
1. User interacts with frontend
2. Frontend sends request to Express backend
3. Backend validates request
4. Backend fetches weather data from OpenWeather API
5. Backend processes and stores data in MongoDB (if needed)
6. Backend sends response back to frontend
7. Frontend updates UI

### 6.2 API Flow (Example: Get Current Weather)
```
User Input → Frontend → GET /api/weather/current
                         ↓
                  Validate Location
                         ↓
                  Fetch from OpenWeather API
                         ↓
                  Process & Format Data
                         ↓
                  Return Response to Frontend
                         ↓
                  Display Weather in UI
```

---

## 7. Development Roadmap

### Phase 1: Project Setup
- [ ] Initialize backend (Express, MongoDB)
- [ ] Initialize frontend (React + Vite + Tailwind)
- [ ] Set up environment variables
- [ ] Configure API keys (OpenWeather, MongoDB)

### Phase 2: Backend Development
- [ ] Connect to MongoDB Atlas
- [ ] Create WeatherRecord model
- [ ] Implement weather API integration
- [ ] Build weather endpoints
- [ ] Build record CRUD endpoints
- [ ] Implement validation endpoints
- [ ] Add error handling middleware
- [ ] Implement CSV/JSON export

### Phase 3: Frontend Development
- [ ] Set up routing
- [ ] Create basic page components
- [ ] Implement search functionality
- [ ] Implement user location detection
- [ ] Display current weather
- [ ] Display 5-day forecast
- [ ] Build records management UI
- [ ] Add export functionality

### Phase 4: Testing & Polish
- [ ] Test all API endpoints
- [ ] Test frontend functionality
- [ ] Add error handling UI
- [ ] Style with Tailwind CSS
- [ ] Optional: Google Maps integration

### Phase 5: Deployment Preparation
- [ ] Environment-specific configs
- [ ] CORS configuration
- [ ] Security checks
- [ ] Performance optimization
