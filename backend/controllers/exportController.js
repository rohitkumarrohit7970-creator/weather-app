const exportService = require('../services/exportService');
const logger = require('../config/logger');

const exportJson = async (req, res, next) => {
  try {
    const { filename, content } = await exportService.exportToJson(req.query);
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.status(200).send(content);
  } catch (error) {
    logger.error(`Error exporting JSON: ${error.message}`);
    next(error);
  }
};

const exportCsv = async (req, res, next) => {
  try {
    const { filename, content } = await exportService.exportToCsv(req.query);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.status(200).send(content);
  } catch (error) {
    logger.error(`Error exporting CSV: ${error.message}`);
    next(error);
  }
};

module.exports = {
  exportJson,
  exportCsv
};
