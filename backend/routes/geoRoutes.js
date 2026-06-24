const express = require('express');
const geocodingService = require('../utils/geocoding');
const logger = require('../config/logger');

const router = express.Router();

router.post('/search', async (req, res, next) => {
  try {
    const { q, limit, countrycodes } = req.body;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Query parameter is required'
      });
    }
    
    const results = await geocodingService.search(q, {
      limit: limit || 5,
      countrycodes
    });
    
    logger.info(`Geocode search: ${q} - Found ${results.length} results`);
    
    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    logger.error(`Geocode search failed: ${error.message}`);
    next(error);
  }
});

router.post('/reverse', async (req, res, next) => {
  try {
    const { lat, lon, zoom } = req.body;
    
    if (!lat || !lon) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required'
      });
    }
    
    const result = await geocodingService.reverseGeocode(parseFloat(lat), parseFloat(lon), {
      zoom: zoom || 18
    });
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Location not found'
      });
    }
    
    logger.info(`Reverse geocode: ${lat}, ${lon} - Success`);
    
    res.status(200).json({
      success: true,
      data: result
    });
  } catch (error) {
    logger.error(`Reverse geocode failed: ${error.message}`);
    next(error);
  }
});

module.exports = router;
