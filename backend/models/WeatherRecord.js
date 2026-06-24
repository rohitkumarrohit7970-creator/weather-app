const mongoose = require('mongoose');

const weatherRecordSchema = new mongoose.Schema(
  {
    location: {
      type: {
        type: String,
        enum: {
          values: ['city', 'zip', 'coordinates', 'landmark'],
          message: 'Location type must be either: city, zip, coordinates, or landmark'
        },
        required: [true, 'Location type is required']
      },
      value: {
        type: String,
        required: [true, 'Location value is required'],
        trim: true
      },
      coordinates: {
        lat: {
          type: Number,
          min: [-90, 'Latitude must be between -90 and 90'],
          max: [90, 'Latitude must be between -90 and 90']
        },
        lon: {
          type: Number,
          min: [-180, 'Longitude must be between -180 and 180'],
          max: [180, 'Longitude must be between -180 and 180']
        }
      },
      city: {
        type: String,
        trim: true,
        maxlength: [100, 'City name cannot exceed 100 characters']
      },
      country: {
        type: String,
        trim: true,
        maxlength: [100, 'Country name cannot exceed 100 characters']
      },
      countryCode: {
        type: String,
        trim: true,
        maxlength: [10, 'Country code cannot exceed 10 characters']
      },
      timezone: {
        type: String
      }
    },
    currentWeather: {
      temperature: {
        type: Number,
        min: [-100, 'Temperature cannot be below -100°C'],
        max: [60, 'Temperature cannot exceed 60°C']
      },
      feelsLike: {
        type: Number,
        min: [-100, 'Feels like temperature cannot be below -100°C'],
        max: [60, 'Feels like temperature cannot exceed 60°C']
      },
      humidity: {
        type: Number,
        min: [0, 'Humidity cannot be negative'],
        max: [100, 'Humidity cannot exceed 100%']
      },
      pressure: {
        type: Number,
        min: [800, 'Pressure cannot be below 800 hPa'],
        max: [1100, 'Pressure cannot exceed 1100 hPa']
      },
      windSpeed: {
        type: Number,
        min: [0, 'Wind speed cannot be negative'],
        max: [200, 'Wind speed cannot exceed 200 m/s']
      },
      windDirection: {
        type: Number,
        min: [0, 'Wind direction must be between 0 and 360'],
        max: [360, 'Wind direction must be between 0 and 360']
      },
      description: {
        type: String,
        trim: true,
        maxlength: [200, 'Weather description cannot exceed 200 characters']
      },
      icon: {
        type: String,
        trim: true
      },
      visibility: {
        type: Number,
        min: [0, 'Visibility cannot be negative'],
        max: [100000, 'Visibility cannot exceed 100000 meters']
      },
      cloudCover: {
        type: Number,
        min: [0, 'Cloud cover cannot be negative'],
        max: [100, 'Cloud cover cannot exceed 100%']
      },
      uvIndex: {
        type: Number,
        min: [0, 'UV index cannot be negative'],
        max: [15, 'UV index cannot exceed 15']
      },
      dewPoint: {
        type: Number
      }
    },
    forecast: [
      {
        date: {
          type: Date,
          required: [true, 'Forecast date is required']
        },
        temperature: {
          min: {
            type: Number,
            min: [-100, 'Min temperature cannot be below -100°C'],
            max: [60, 'Min temperature cannot exceed 60°C']
          },
          max: {
            type: Number,
            min: [-100, 'Max temperature cannot be below -100°C'],
            max: [60, 'Max temperature cannot exceed 60°C']
          },
          day: {
            type: Number,
            min: [-100, 'Day temperature cannot be below -100°C'],
            max: [60, 'Day temperature cannot exceed 60°C']
          },
          night: {
            type: Number,
            min: [-100, 'Night temperature cannot be below -100°C'],
            max: [60, 'Night temperature cannot exceed 60°C']
          },
          eve: {
            type: Number
          },
          morn: {
            type: Number
          }
        },
        humidity: {
          type: Number,
          min: [0, 'Humidity cannot be negative'],
          max: [100, 'Humidity cannot exceed 100%']
        },
        pressure: {
          type: Number,
          min: [800, 'Pressure cannot be below 800 hPa'],
          max: [1100, 'Pressure cannot exceed 1100 hPa']
        },
        windSpeed: {
          type: Number,
          min: [0, 'Wind speed cannot be negative'],
          max: [200, 'Wind speed cannot exceed 200 m/s']
        },
        windGust: {
          type: Number
        },
        windDeg: {
          type: Number
        },
        description: {
          type: String,
          trim: true,
          maxlength: [200, 'Weather description cannot exceed 200 characters']
        },
        icon: {
          type: String,
          trim: true
        },
        precipitation: {
          type: Number,
          min: [0, 'Precipitation cannot be negative']
        },
        pop: {
          type: Number,
          min: [0, 'Probability of precipitation cannot be negative'],
          max: [100, 'Probability of precipitation cannot exceed 100%']
        },
        snow: {
          type: Number
        },
        rain: {
          type: Number
        },
        clouds: {
          type: Number
        },
        uvIndex: {
          type: Number
        },
        summary: {
          type: String,
          trim: true
        }
      }
    ],
    dateRange: {
      startDate: {
        type: Date
      },
      endDate: {
        type: Date
      }
    },
    source: {
      type: String,
      default: 'OpenWeatherMap',
      trim: true
    },
    tags: [
      {
        type: String,
        trim: true
      }
    ]
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

// Indexes
weatherRecordSchema.index({ 'location.value': 1, createdAt: -1 });
weatherRecordSchema.index({ 'location.coordinates.lat': 1, 'location.coordinates.lon': 1 });
weatherRecordSchema.index({ 'location.city': 1, 'location.country': 1 });
weatherRecordSchema.index({ createdAt: -1 });
weatherRecordSchema.index({ tags: 1 });

// Pre-save hook for validation
weatherRecordSchema.pre('save', function (next) {
  if (this.dateRange && this.dateRange.startDate && this.dateRange.endDate) {
    if (this.dateRange.startDate > this.dateRange.endDate) {
      next(new Error('Start date must be before or equal to end date'));
      return;
    }
  }
  next();
});

// Virtual for location coordinates string
weatherRecordSchema.virtual('location.coordinatesString').get(function () {
  if (this.location.coordinates && this.location.coordinates.lat && this.location.coordinates.lon) {
    return `${this.location.coordinates.lat.toFixed(4)}, ${this.location.coordinates.lon.toFixed(4)}`;
  }
  return null;
});

// Virtual for current weather summary
weatherRecordSchema.virtual('currentWeatherSummary').get(function () {
  if (this.currentWeather) {
    return `${this.currentWeather.description} - ${Math.round(this.currentWeather.temperature)}°C, ${this.currentWeather.humidity}% humidity`;
  }
  return null;
});

const WeatherRecord = mongoose.model('WeatherRecord', weatherRecordSchema);

module.exports = WeatherRecord;
