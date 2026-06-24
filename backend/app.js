const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const logger = require('./config/logger');

// Routes
const weatherRoutes = require('./routes/weatherRoutes');
const recordRoutes = require('./routes/recordRoutes');
const validationRoutes = require('./routes/validationRoutes');
const geoRoutes = require('./routes/geoRoutes');
const exportRoutes = require('./routes/exportRoutes');

// Middleware
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();

// Morgan logger stream
const stream = {
  write: (message) => logger.info(message.trim())
};

// Security & rate limiting
app.use(helmet());

const allowedOrigins = ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003', 'http://localhost:5173'];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  message: 'Too many requests, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', apiLimiter);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev', { stream }));

// Routes
app.use('/api/weather', weatherRoutes);
app.use('/api/records', recordRoutes);
app.use('/api/validate', validationRoutes);
app.use('/api/geo', geoRoutes);
app.use('/api/export', exportRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Weather App API is running!',
    timestamp: new Date().toISOString()
  });
});

// Error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
