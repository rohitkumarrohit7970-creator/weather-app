const mongoose = require('mongoose');

const weatherLogSchema = new mongoose.Schema(
  {
    location: {
      city: {
        type: String,
        required: [true, 'City is required'],
        trim: true,
        index: true
      },
      country: {
        type: String,
        trim: true,
        index: true
      },
      coordinates: {
        lat: {
          type: Number,
          required: [true, 'Latitude is required']
        },
        lon: {
          type: Number,
          required: [true, 'Longitude is required']
        }
      }
    },
    date: {
      type: Date,
      required: [true, 'Date is required'],
      index: true
    },
    weather: {
      temperature: {
        min: { type: Number, required: true },
        max: { type: Number, required: true },
        avg: { type: Number }
      },
      humidity: {
        min: Number,
        max: Number,
        avg: Number
      },
      conditions: [
        {
          type: String,
          trim: true
        }
      ],
      mainCondition: {
        type: String,
        trim: true
      },
      precipitation: {
        total: Number,
        type: { type: String, enum: ['rain', 'snow', 'none'] }
      }
    },
    notes: {
      type: String,
      trim: true
    },
    source: {
      type: String,
      default: 'manual',
      enum: ['manual', 'OpenWeatherMap', 'AccuWeather', 'other']
    }
  },
  {
    timestamps: true
  }
);

weatherLogSchema.index({ 'location.city': 1, date: -1 });
weatherLogSchema.index({ 'location.coordinates.lat': 1, 'location.coordinates.lon': 1 });

const WeatherLog = mongoose.model('WeatherLog', weatherLogSchema);

module.exports = WeatherLog;
