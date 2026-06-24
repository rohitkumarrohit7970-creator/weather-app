const express = require('express');
const { exportJson, exportCsv } = require('../controllers/exportController');

const router = express.Router();

router.get('/json', exportJson);
router.get('/csv', exportCsv);

module.exports = router;
