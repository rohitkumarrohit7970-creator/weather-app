# Weather App Backend API

A complete backend API for a weather application built with Node.js, Express.js, and MongoDB Atlas.

## 📁 Folder Structure

```
backend/
├── config/                 # Configuration files
│   ├── db.js              # MongoDB connection setup
│   └── logger.js          # Winston logger configuration
├── controllers/            # Request handlers
│   ├── recordController.js
│   ├── validationController.js
│   └── weatherController.js
├── middleware/             # Express middleware
│   ├── errorHandler.js    # Error handling
│   └── validator.js       # Validation middleware
├── models/                # Mongoose models
│   └── WeatherRecord.js
├── routes/                # API routes
│   ├── recordRoutes.js
│   ├── validationRoutes.js
│   └── weatherRoutes.js
├── utils/                 # Utility functions
│   ├── csvExport.js
│   ├── jsonExport.js
│   └── weatherApi.js
├── validations/           # Joi validation schemas
│   ├── recordValidation.js
│   └── weatherValidation.js
├── logs/                  # Log files (auto-generated)
│   ├── error.log
│   └── combined.log
├── app.js                 # Express app setup
├── server.js              # Server entry point
├── package.json
├── .env                   # Environment variables
└── .gitignore
```

## 📋 File Descriptions

| File | Location | Purpose |
|------|----------|---------|
| `app.js` | `/` | Express application setup with middleware, routes, and health check |
| `server.js` | `/` | Server entry point, connects to MongoDB and starts the server |
| `db.js` | `/config/` | MongoDB connection configuration using Mongoose |
| `logger.js` | `/config/` | Winston logger for centralized logging |
| `errorHandler.js` | `/middleware/` | Global error handling with Mongoose/Joi error support |
| `validator.js` | `/middleware/` | Validation middleware using Joi |
| `weatherValidation.js` | `/validations/` | Joi schemas for weather endpoints |
| `recordValidation.js` | `/validations/` | Joi schemas for record endpoints |

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account or local MongoDB instance
- OpenWeatherMap API key

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.ifcwvsw.mongodb.net/weatherapp?retryWrites=true&w=majority&appName=Cluster0
OPENWEATHER_API_KEY=your_api_key_here
NODE_ENV=development
```

4. Start the server:

```bash
# Development mode
npm run dev

# Production mode
npm start
```

## 🔗 API Endpoints

### Weather
- `GET /api/weather/current` - Get current weather by location
- `GET /api/weather/forecast` - Get 5-day weather forecast
- `GET /api/weather/current/location` - Get current weather by coordinates

### Records
- `POST /api/records` - Create a weather record
- `GET /api/records` - Get all weather records
- `GET /api/records/export/csv` - Export records to CSV
- `GET /api/records/export/json` - Export records to JSON
- `GET /api/records/:id` - Get record by ID
- `PUT /api/records/:id` - Update record
- `DELETE /api/records/:id` - Delete record

### Validation
- `POST /api/validate/location` - Validate location
- `POST /api/validate/date-range` - Validate date range

### Health Check
- `GET /api/health` - Check API status

## 📝 Key Features

- ✅ **MVC Architecture** - Clean separation of concerns
- ✅ **Environment Variables** - Managed via dotenv
- ✅ **Centralized Error Handling** - Comprehensive error handling for all error types
- ✅ **Validation** - Joi validation schemas for all requests
- ✅ **Logging** - Winston logger with file and console transport
- ✅ **Security** - CORS enabled for cross-origin requests
- ✅ **Clean Folder Structure** - Well-organized project layout
