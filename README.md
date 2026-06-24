# 🌤️ Weather App - Full Stack Weather Application

A complete, production-ready full stack weather application built with React, Express, and MongoDB. Features real-time weather data, 5-day forecasts, location search, and weather record management with CSV/JSON export capabilities.

---

## 📋 Project Overview

The Weather App is a modern, responsive web application that allows users to:
- Search for weather by city, zip code, coordinates, or landmarks
- Get real-time current weather data
- View 5-day weather forecasts
- Save weather records to a database
- Export records as CSV or JSON
- Browse, edit, and delete saved records

The application uses Open-Meteo (free, no API key required) for weather data and OpenStreetMap Nominatim for geocoding, making it completely free to use without any paid API dependencies.

---

## ✨ Features

### Core Functionality
- 🔍 **Multi-type Location Search**: Search by city, zip code, coordinates, or landmarks
- 🌍 **Browser Geolocation**: One-click access to your current location's weather
- 📊 **Current Weather**: Temperature, feels like, humidity, pressure, wind, visibility, and more
- 📅 **5-Day Forecast**: Detailed daily forecasts with temperature ranges
- 🗺️ **Interactive Map**: Visualize weather locations with Leaflet maps
- 💾 **Record Management**: Save, view, edit, and delete weather records
- 📤 **Data Export**: Export records as CSV or JSON files
- 📱 **Responsive Design**: Works beautifully on desktop and mobile devices
- 🔒 **Secure Backend**: Helmet security headers, rate limiting, and CORS protection

### User Experience
- 🎨 **Modern UI**: Clean, beautiful interface built with Tailwind CSS
- ⚡ **Fast Performance**: Optimized API calls and client-side rendering
- 📝 **User-friendly Errors**: Clear, helpful error messages for all scenarios
- 🎯 **Accessibility**: Semantic HTML and keyboard-friendly navigation

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Maps**: Leaflet + React Leaflet
- **Routing**: React Router

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB Atlas with Mongoose ODM
- **Validation**: Joi
- **Logging**: Winston
- **Security**: Helmet, CORS, Express Rate Limit
- **Weather Data**: Open-Meteo API
- **Geocoding**: Open-Meteo Geocoding API

---

## 📁 Project Structure

```
weather-app/
├── backend/
│   ├── config/              # Configuration (DB, logger)
│   ├── controllers/         # Request handlers
│   ├── middleware/          # Express middleware
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   ├── utils/               # Utility functions
│   ├── validations/         # Joi validation schemas
│   ├── docs/                # API documentation
│   ├── logs/                # Auto-generated log files
│   ├── app.js               # Express app setup
│   ├── server.js            # Server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── contexts/        # React Context providers
│   │   ├── services/        # API service layer
│   │   └── layouts/         # Layout components
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── API.md                   # Complete API documentation
├── ARCHITECTURE.md          # System architecture design
├── FINAL_TECHNICAL_ASSESSMENT.md
└── README.md               # This file!
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account (or local MongoDB instance)
- Git

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd weather-app
```

### Step 2: Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables (create `.env` file):
```env
# Server Configuration
PORT=5001
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.ifcwvsw.mongodb.net/weatherapp?retryWrites=true&w=majority&appName=Cluster0

# Weather Provider (optional, defaults to open-meteo)
WEATHER_PROVIDER=open-meteo
```

4. Start the backend server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The backend will be running at `http://localhost:5001`

### Step 3: Frontend Setup

1. Open a new terminal and navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables (create `.env` file):
```env
VITE_API_URL=http://localhost:5001/api
```

4. Start the frontend development server:
```bash
npm run dev
```

The frontend will be running at `http://localhost:5173` (or similar port, check terminal output)

---

## 🔧 Environment Variables

### Backend (`.env`)
| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `PORT` | Backend server port | No | `5001` |
| `NODE_ENV` | Environment mode | No | `development` |
| `MONGODB_URI` | MongoDB connection string | Yes | - |
| `WEATHER_PROVIDER` | Weather data provider | No | `open-meteo` |

### Frontend (`.env`)
| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `VITE_API_URL` | Backend API URL | Yes | - |

---

## 🌐 API Endpoints

### Base URL
All endpoints are prefixed with `/api`

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Check API health status |

### Weather Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/weather/current` | Get current weather by location |
| GET | `/weather/forecast` | Get 5-day forecast by location |
| GET | `/weather/current/location` | Get weather by coordinates |

### Records Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/records` | Create a new weather record |
| GET | `/records` | Get all records (paginated/filtered) |
| GET | `/records/:id` | Get record by ID |
| PUT | `/records/:id` | Update a record |
| DELETE | `/records/:id` | Delete a record |

### Export Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/export/csv` | Export records as CSV |
| GET | `/export/json` | Export records as JSON |

### Validation Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/validate/location` | Validate location input |
| POST | `/validate/date-range` | Validate date range |

### Geocoding Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/geo/search` | Search for locations |
| POST | `/geo/reverse` | Reverse geocode coordinates |

> **Complete API Documentation**: See [API.md](./API.md) for detailed request/response examples and parameters.

---

## 📸 Screenshots

### Home Page - Weather Search
![Weather Search](./docs/screenshots/home-search.png)
_Search for weather by city name, zip code, coordinates, or landmarks_

### Current Weather Display
![Current Weather](./docs/screenshots/current-weather.png)
_View detailed current weather information with interactive map_

### Records Management
![Records Management](./docs/screenshots/records.png)
_Save, view, edit, and delete weather records with export functionality_


---

## 🚀 Usage Guide

### 1. Search for Weather
1. On the Home page, select a location type (City, Zip, Coordinates, Landmark)
2. Enter your location and click "Search"
3. View current weather and 5-day forecast

### 2. Use Current Location
1. Click "Use My Location" button
2. Allow browser access to your location
3. Weather for your current location will load automatically

### 3. Save Weather Records
1. After viewing weather, click "Save to Records"
2. The weather data will be saved to your database

### 4. Manage Records
1. Navigate to the "Records" page
2. View all saved weather records
3. Edit or delete records as needed
4. Export records as CSV or JSON

---

## 🔮 Future Improvements

### Phase 1: Enhanced Features
- [ ] User authentication and accounts
- [ ] Weather alerts and notifications
- [ ] Favorite locations list
- [ ] Weather history comparison
- [ ] Multiple weather providers fallback
- [ ] Air quality index (AQI) data
- [ ] Weather widgets and embeds

### Phase 2: UX Improvements
- [ ] Dark/light theme toggle
- [ ] Weather animations and transitions
- [ ] Advanced search with autocomplete
- [ ] Offline mode with PWA
- [ ] Weather radar view
- [ ] Share weather via social media

### Phase 3: Performance & Scalability
- [ ] Redis caching for weather data
- [ ] CDN for static assets
- [ ] Database indexing and optimization
- [ ] Load balancing for production
- [ ] Docker containerization
- [ ] CI/CD pipeline setup

### Phase 4: Advanced Features
- [ ] Machine learning weather predictions
- [ ] Historical weather data analysis
- [ ] Weather API for third-party use
- [ ] Mobile app (React Native)
- [ ] Voice search integration
- [ ] Smartwatch compatibility

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Open-Meteo** - Free weather data API (no API key required!)
- **OpenStreetMap** - Open-source geocoding
- **Tailwind CSS** - Utility-first CSS framework
- **React** - The library for web user interfaces
- **Vite** - Next generation frontend tooling
- **MongoDB** - Developer data platform

---

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub!

---

## 🌟 Show Your Support

Give this project a ⭐ if you found it useful!

---

<div align="center">
  <p>Built with ❤️ using modern web technologies</p>
</div>
