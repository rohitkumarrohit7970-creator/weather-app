const Joi = require('joi');

const createRecordSchema = Joi.object({
  location: Joi.object({
    type: Joi.string().valid('city', 'zip', 'coordinates', 'landmark').required(),
    value: Joi.string().trim().required(),
    coordinates: Joi.object({
      lat: Joi.number().min(-90).max(90),
      lon: Joi.number().min(-180).max(180)
    }).optional(),
    city: Joi.string().trim().max(100).optional(),
    country: Joi.string().trim().max(100).optional(),
    countryCode: Joi.string().trim().max(10).optional(),
    timezone: Joi.string().optional()
  }).required(),
  currentWeather: Joi.object({
    temperature: Joi.number().min(-100).max(60).optional(),
    feelsLike: Joi.number().min(-100).max(60).optional(),
    humidity: Joi.number().min(0).max(100).optional(),
    pressure: Joi.number().min(800).max(1100).optional(),
    windSpeed: Joi.number().min(0).max(200).optional(),
    windDirection: Joi.number().min(0).max(360).optional(),
    description: Joi.string().trim().max(200).optional(),
    icon: Joi.string().trim().optional(),
    visibility: Joi.number().min(0).max(100000).optional(),
    cloudCover: Joi.number().min(0).max(100).optional(),
    uvIndex: Joi.number().min(0).max(15).optional(),
    dewPoint: Joi.number().optional()
  }).optional(),
  forecast: Joi.array().items(
    Joi.object({
      date: Joi.date().required(),
      temperature: Joi.object({
        min: Joi.number().min(-100).max(60).optional(),
        max: Joi.number().min(-100).max(60).optional(),
        day: Joi.number().min(-100).max(60).optional(),
        night: Joi.number().min(-100).max(60).optional(),
        eve: Joi.number().optional(),
        morn: Joi.number().optional()
      }).optional(),
      humidity: Joi.number().min(0).max(100).optional(),
      pressure: Joi.number().min(800).max(1100).optional(),
      windSpeed: Joi.number().min(0).max(200).optional(),
      windGust: Joi.number().optional(),
      windDeg: Joi.number().optional(),
      description: Joi.string().trim().max(200).optional(),
      icon: Joi.string().trim().optional(),
      precipitation: Joi.number().min(0).optional(),
      pop: Joi.number().min(0).max(100).optional(),
      snow: Joi.number().optional(),
      rain: Joi.number().optional(),
      clouds: Joi.number().optional(),
      uvIndex: Joi.number().optional(),
      summary: Joi.string().trim().optional()
    })
  ).optional(),
  dateRange: Joi.object({
    startDate: Joi.date().optional(),
    endDate: Joi.date().optional()
  }).optional(),
  source: Joi.string().trim().default('OpenWeatherMap'),
  tags: Joi.array().items(Joi.string().trim()).optional()
});

const validateRecordCreation = (data) => {
  return createRecordSchema.validate(data, { abortEarly: false });
};

module.exports = {
  validateRecordCreation,
  createRecordSchema
};
