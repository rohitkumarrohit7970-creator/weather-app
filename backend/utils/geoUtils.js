const geocodingService = require('./geocoding');
const logger = require('../config/logger');

const geoUtils = {
  validateAndGeocode: async (type, value) => {
    try {
      let locationData;
      let validationResult;

      switch (type) {
        case 'city':
          validationResult = await geocodingService.validateCity(value);
          locationData = validationResult.location;
          break;

        case 'zip':
          validationResult = await geocodingService.validateZipCode(value);
          locationData = validationResult.location;
          break;

        case 'landmark':
          validationResult = await geocodingService.validateLandmark(value);
          locationData = validationResult.location;
          break;

        case 'coordinates':
          locationData = await geocodingService.getCoordinates(value, 'coordinates');
          validationResult = { valid: true, message: 'Coordinates validated' };
          break;

        default:
          throw new Error('Invalid location type');
      }

      return {
        isValid: validationResult.valid,
        message: validationResult.message,
        location: locationData,
        coordinates: locationData?.coordinates
      };
    } catch (error) {
      logger.error(`Error in validateAndGeocode: ${error.message}`);
      throw error;
    }
  },

  formatLocationForWeather: (geoLocation, type, value) => {
    const formatted = {
      type,
      value,
      coordinates: geoLocation?.coordinates || null
    };

    if (geoLocation) {
      formatted.city = geoLocation.address?.city || geoLocation.address?.town || geoLocation.address?.village;
      formatted.country = geoLocation.address?.country;
      formatted.countryCode = geoLocation.address?.country_code?.toUpperCase();
      formatted.displayName = geoLocation.displayName;
    }

    return formatted;
  },

  isCoordinateValid: (lat, lon) => {
    return (
      typeof lat === 'number' && lat >= -90 && lat <= 90 && typeof lon === 'number' && lon >= -180 && lon <= 180
    );
  }
};

module.exports = geoUtils;
