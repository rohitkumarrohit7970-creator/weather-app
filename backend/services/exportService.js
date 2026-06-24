const WeatherRecord = require('../models/WeatherRecord');
const { createCsv } = require('../utils/csvExport');
const { createJson } = require('../utils/jsonExport');
const logger = require('../config/logger');

class ExportService {
  async getFilteredRecords(query = {}) {
    const {
      locationType, locationValue, startDate, endDate, tags } = query;
    const filter = {};

    if (locationType) {
      filter['location.type'] = locationType;
    }
    if (locationValue) {
      filter['location.value'] = { $regex: locationValue, $options: 'i' };
    }
    if (tags && tags.length > 0) {
      filter.tags = { $in: Array.isArray(tags) ? tags : [tags] };
    }
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    logger.info(`Fetching records for export with filter: ${JSON.stringify(filter)}`);
    const records = await WeatherRecord.find(filter).sort({ createdAt: -1 }).lean();
    return records;
  }

  async exportToJson(query = {}) {
    const records = await this.getFilteredRecords(query);
    return {
      filename: `weather_records_${Date.now()}.json`,
      content: createJson(records)
    };
  }

  async exportToCsv(query = {}) {
    const records = await this.getFilteredRecords(query);
    return {
      filename: `weather_records_${Date.now()}.csv`,
      content: createCsv(records)
    };
  }
}

module.exports = new ExportService();
