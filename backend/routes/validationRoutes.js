const express = require('express');
const {
  validateLocationHandler,
  validateDateRangeHandler
} = require('../controllers/validationController');

const router = express.Router();

router.post('/location', validateLocationHandler);
router.post('/date-range', validateDateRangeHandler);

module.exports = router;
