# Nominatim OpenStreetMap Integration

## Overview

This weather app now integrates with Nominatim OpenStreetMap API for geocoding and reverse geocoding.

## Files Created/Updated:

1. `utils/geocoding.js` - Main geocoding service
2. `utils/geoUtils.js` - Geocoding utility functions
3. `routes/geoRoutes.js` - New geocoding endpoints
4. `controllers/validationController.js` - Updated to use geocoding for validation
5. `controllers/weatherController.js` - Updated to use geocoding for better accuracy
6. `app.js` - Added geocoding routes

## Features:

1. **Location Validation:
- Validate city names with Nominatim
- Validate zip codes
- Validate landmarks
- Validate coordinates
2. **Geocoding**: Convert location to coordinates
3. **Reverse Geocoding**: Convert coordinates to location
4. **Enhanced Weather Fetching: Better accuracy using coordinates

## API Endpoints:

### Geocoding Endpoints:
| Method | Endpoint | Description |
|--------|----------|-----------|
| POST   | `/api/geo/search` | Search for a location |
| POST   | `/api/geo/reverse` | Reverse geocode coordinates |

### Example Requests:

```bash
# Search for a location
POST /api/geo/search
{ "q": "Paris, France" }

# Reverse geocode
POST /api/geo/reverse
{ "lat": 48.8566, "lon": 2.3522 }
