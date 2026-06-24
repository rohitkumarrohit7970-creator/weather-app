const axios = require('axios');
const logger = require('../config/logger');

const OPEN_METEO_GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1';

class GeocodingService {
  constructor() {
    this.client = axios.create({
      baseURL: OPEN_METEO_GEOCODING_URL,
      timeout: 10000
    });
  }

  async search(query, options = {}) {
    try {
      const params = {
        name: query,
        count: options.limit || 5,
        language: 'en',
        format: 'json',
        ...options
      };

      logger.debug(`Geocoding query: ${query}`);

      const response = await this.client.get('/search', { params });

      if (!response.data || !response.data.results || response.data.results.length === 0) {
        logger.warn(`No results found for query: ${query}`);
        return [];
      }

      return response.data.results.map(result => this.formatResult(result));
    } catch (error) {
      logger.error(`Geocoding search failed for query: ${query}`, {
        error: error.message
      });
      throw new Error(`Failed to geocode location: ${error.message}`);
    }
  }

  async reverseGeocode(lat, lon, options = {}) {
    try {
      const params = {
        latitude: lat,
        longitude: lon,
        language: 'en',
        format: 'json',
        ...options
      };

      logger.debug(`Reverse geocoding coordinates: ${lat}, ${lon}`);

      const response = await this.client.get('/reverse', { params });

      if (!response.data) {
        logger.warn(`No results found for coordinates: ${lat}, ${lon}`);
        return null;
      }

      return this.formatResult(response.data);
    } catch (error) {
      logger.error(`Reverse geocoding failed for coordinates: ${lat}, ${lon}`, {
        error: error.message
      });
      throw new Error(`Failed to reverse geocode coordinates: ${error.message}`);
    }
  }

  async validateCity(cityName) {
    try {
      const results = await this.search(cityName, {
        limit: 3 });
      if (results.length === 0) return { valid: false, message: 'City not found' };

      const validCity = results.find(r => r.address && r.address.city || r.address.town || r.address.village);
      if (!validCity) {
        return { valid: false, message: 'Location found but not a city' };
      }

      return {
        valid: true,
        message: 'City validated successfully',
        location: validCity
      };
    } catch (error) {
      logger.error(`City validation failed: ${error.message}`);
      throw new Error(`Failed to validate city`);
    }
  }

  async validateZipCode(zipCode, countryCode = null) {
    try {
      let query = zipCode;
      if (countryCode) {
        query = `${zipCode}, ${countryCode}`;
      }

      const results = await this.search(query, { limit: 3 });
      if (results.length === 0) return { valid: false, message: 'Zip code not found' };

      const validZip = results.find(r => r.address && r.address.postcode === zipCode.toString());
      if (!validZip) {
        return { valid: false, message: 'Zip code not found for this country' };
      }

      return {
        valid: true,
        message: 'Zip code validated successfully',
        location: validZip
      };
    } catch (error) {
      logger.error(`Zip code validation failed: ${error.message}`);
      throw new Error(`Failed to validate zip code`);
    }
  }

  async validateLandmark(landmark) {
    try {
      const results = await this.search(landmark, { limit: 5 });
      if (results.length === 0) return { valid: false, message: 'Landmark not found' };

      const validLandmark = results.find(r =>
        r.type === 'tourism' || r.type === 'historic' || r.type === 'shop' || r.type === 'attraction');
      
      return {
        valid: true,
        message: 'Landmark validated successfully',
        location: validLandmark || results[0]
      };
    } catch (error) {
      logger.error(`Landmark validation failed: ${error.message}`);
      throw new Error(`Failed to validate landmark`);
    }
  }

  async getCoordinates(location, type) {
    try {
      let query = location;
      if (type === 'coordinates') {
        const [lat, lon] = location.split(',').map(coord => parseFloat(coord.trim()));
        if (isNaN(lat) || isNaN(lon)) {
          throw new Error('Invalid coordinates format');
        }
        const reverseResult = await this.reverseGeocode(lat, lon);
        if (reverseResult) {
          reverseResult.coordinates = { lat, lon };
          return reverseResult;
        }
        return {
          coordinates: { lat, lon }
        };
      }

      const results = await this.search(query, { limit: 1 });
      if (results.length === 0) {
        throw new Error('Location not found');
      }
      return results[0];
    } catch (error) {
      logger.error(`Failed to get coordinates for: ${location}`, { error: error.message });
      throw error;
    }
  }

  formatResult(result) {
    // Build address object from Open-Meteo's format
    const address = {};
    if (result.name) address.city = result.name;
    if (result.country) address.country = result.country;
    if (result.country_code) address.country_code = result.country_code;
    if (result.admin1) address.state = result.admin1;
    if (result.admin2) address.county = result.admin2;
    if (result.postcodes && result.postcodes.length > 0) address.postcode = result.postcodes[0];
    
    return {
      displayName: [
        result.name,
        result.admin1,
        result.country
      ].filter(Boolean).join(', '),
      coordinates: {
        lat: result.latitude,
        lon: result.longitude
      },
      address,
      type: result.feature_code || 'place',
      osmId: result.id,
      osmType: result.osm_type || 'N',
      placeId: result.id,
      boundingBox: null
    };
  }
}

module.exports = new GeocodingService();
