const geocodingService = require('../utils/geocoding');
const geoUtils = require('../utils/geoUtils');
const logger = require('../config/logger');

const validateLocationHandler = async (req, res, next) => {
  try {
    const { type, value } = req.body;
    
    if (!type || !value) {
      return res.status(400).json({
        valid: false,
        message: 'Location type and value are required'
      });
    }
    
    let result;
    switch (type) {
      case 'city':
        result = await geocodingService.validateCity(value);
        break;
      case 'zip':
        result = await geocodingService.validateZipCode(value);
        break;
      case 'landmark':
        result = await geocodingService.validateLandmark(value);
        break;
      case 'coordinates':
        const [lat, lon] = value.split(',').map(coord => parseFloat(coord.trim()));
        if (!geoUtils.isCoordinateValid(lat, lon)) {
          return res.status(400).json({ valid: false, message: 'Invalid coordinates format' });
        }
        const coordLocation = await geocodingService.reverseGeocode(lat, lon);
        result = {
          valid: true,
          message: 'Coordinates validated',
          location: coordLocation || { coordinates: { lat, lon } }
        };
        break;
      default:
        return res.status(400).json({ valid: false, message: 'Invalid location type' });
    }
    
    const response = {
      valid: result.valid,
      message: result.message
    };
    
    if (result.location) {
      response.location = {
        displayName: result.location.displayName,
        coordinates: result.location.coordinates,
        city: result.location.address?.city,
        country: result.location.address?.country
      };
    }
    
    logger.info(`Location validation successful: ${type} - ${value}`);
    res.status(200).json(response);
  } catch (error) {
    logger.error(`Location validation failed: ${error.message}`);
    res.status(400).json({
      valid: false,
      message: `Location validation failed: ${error.message}`
    });
  }
};

const validateDateRangeHandler = (req, res) => {
  const { startDate, endDate } = req.body;
  
  if (!startDate || !endDate) {
    return res.status(400).json({ valid: false, message: 'Both start and end dates are required' });
  }
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return res.status(400).json({ valid: false, message: 'Invalid date format' });
  }
  
  if (start > end) {
    return res.status(400).json({ valid: false, message: 'Start date must be before end date' });
  }
  
  res.status(200).json({ valid: true, message: 'Date range is valid' });
};

module.exports = {
  validateLocationHandler,
  validateDateRangeHandler
};
