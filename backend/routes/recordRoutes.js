const express = require('express');
const {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
  exportCsv,
  exportJson
} = require('../controllers/recordController');
const { validateDateRange } = require('../middleware/validator');

const router = express.Router();

router.post('/', createRecord);
router.get('/', validateDateRange, getRecords);
router.get('/export/csv', validateDateRange, exportCsv);
router.get('/export/json', validateDateRange, exportJson);
router.get('/:id', getRecordById);
router.put('/:id', updateRecord);
router.delete('/:id', deleteRecord);

module.exports = router;
