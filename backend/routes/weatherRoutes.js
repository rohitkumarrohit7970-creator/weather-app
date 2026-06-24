const express = require('express');
const {
  getCurrentWeatherHandler,
  getForecastHandler,
  getCurrentWeatherByLocationHandler
} = require('../controllers/weatherController');
const { validateLocation } = require('../middleware/validator');

const router = express.Router();

router.get('/current', validateLocation, getCurrentWeatherHandler);
router.get('/forecast', validateLocation, getForecastHandler);
router.get('/current/location', getCurrentWeatherByLocationHandler);

module.exports = router;
