const Joi = require('joi');
const logger = require('../config/logger');

const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const { error } = schema.validate(req[source], { abortEarly: false });
    
    if (error) {
      logger.error('Validation error:', error.details);
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: error.details.map(detail => detail.message)
      });
    }
    
    next();
  };
};

const validateLocation = (req, res, next) => {
  const schema = Joi.object({
    type: Joi.string().valid('city', 'zip', 'coordinates', 'landmark').required(),
    value: Joi.string().required()
  });
  
  const { error } = schema.validate(req.query, { abortEarly: false });
  
  if (error) {
    logger.error('Location validation error:', error.details);
    return res.status(400).json({
      success: false,
      message: 'Location validation error',
      errors: error.details.map(detail => detail.message)
    });
  }
  
  next();
};

const validateDateRange = (req, res, next) => {
  const { startDate, endDate } = req.query;
  
  if (startDate && endDate) {
    const schema = Joi.object({
      startDate: Joi.date().iso().required(),
      endDate: Joi.date().iso().min(Joi.ref('startDate')).required()
    });
    
    const { error } = schema.validate({ startDate, endDate }, { abortEarly: false });
    
    if (error) {
      logger.error('Date range validation error:', error.details);
      return res.status(400).json({
        success: false,
        message: 'Date range validation error',
        errors: error.details.map(detail => detail.message)
      });
    }
  }
  
  next();
};

module.exports = { validate, validateLocation, validateDateRange };
