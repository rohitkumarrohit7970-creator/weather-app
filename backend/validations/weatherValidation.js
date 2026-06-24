const Joi = require('joi');

const weatherSearchSchema = Joi.object({
  type: Joi.string().valid('city', 'zip', 'coordinates', 'landmark').required(),
  value: Joi.string().required()
});

const locationSchema = Joi.object({
  lat: Joi.number().required(),
  lon: Joi.number().required()
});

const dateRangeSchema = Joi.object({
  startDate: Joi.date().iso(),
  endDate: Joi.date().iso().min(Joi.ref('startDate'))
});

module.exports = {
  weatherSearchSchema,
  locationSchema,
  dateRangeSchema
};
