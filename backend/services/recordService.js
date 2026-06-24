const WeatherRecord = require('../models/WeatherRecord');
const logger = require('../config/logger');

class RecordService {
  async createRecord(data) {
    try {
      logger.info(`Creating new weather record for location: ${data.location?.value}`);
      const record = new WeatherRecord(data);
      await record.save();
      logger.info(`Successfully created record with id: ${record._id}`);
      return record;
    } catch (error) {
      logger.error(`Error creating record: ${error.message}`);
      throw error;
    }
  }

  async getRecords(query = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        locationType,
        locationValue,
        startDate,
        endDate,
        tags,
        sortBy = 'createdAt',
        sortOrder = -1
      } = query;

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
        if (startDate) {
          filter.createdAt.$gte = new Date(startDate);
        }
        if (endDate) {
          filter.createdAt.$lte = new Date(endDate);
        }
      }

      const options = {
        page: parseInt(page),
        limit: parseInt(limit),
        sort: { [sortBy]: parseInt(sortOrder) },
        lean: true
      };

      logger.info(`Fetching records with filter: ${JSON.stringify(filter)}`);
      
      const total = await WeatherRecord.countDocuments(filter);
      const records = await WeatherRecord.find(filter)
        .sort(options.sort)
        .skip((options.page - 1) * options.limit)
        .limit(options.limit);

      return {
        records,
        pagination: {
          page: options.page,
          limit: options.limit,
          total,
          totalPages: Math.ceil(total / options.limit)
        }
      };
    } catch (error) {
      logger.error(`Error fetching records: ${error.message}`);
      throw error;
    }
  }

  async getRecordById(id) {
    try {
      logger.info(`Fetching record by id: ${id}`);
      const record = await WeatherRecord.findById(id);
      if (!record) {
        logger.warn(`Record not found: ${id}`);
        const error = new Error('Record not found');
        error.statusCode = 404;
        throw error;
      }
      return record;
    } catch (error) {
      if (error.name === 'CastError') {
        const castError = new Error('Invalid record ID format');
        castError.statusCode = 400;
        throw castError;
      }
      logger.error(`Error fetching record: ${error.message}`);
      throw error;
    }
  }

  async updateRecord(id, updateData) {
    try {
      logger.info(`Updating record: ${id}`);
      
      const record = await WeatherRecord.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true, context: 'query' }
      );

      if (!record) {
        logger.warn(`Record not found for update: ${id}`);
        const error = new Error('Record not found');
        error.statusCode = 404;
        throw error;
      }

      logger.info(`Successfully updated record: ${id}`);
      return record;
    } catch (error) {
      if (error.name === 'CastError') {
        const castError = new Error('Invalid record ID format');
        castError.statusCode = 400;
        throw castError;
      }
      logger.error(`Error updating record: ${error.message}`);
      throw error;
    }
  }

  async deleteRecord(id) {
    try {
      logger.info(`Deleting record: ${id}`);
      
      const record = await WeatherRecord.findByIdAndDelete(id);

      if (!record) {
        logger.warn(`Record not found for deletion: ${id}`);
        const error = new Error('Record not found');
        error.statusCode = 404;
        throw error;
      }

      logger.info(`Successfully deleted record: ${id}`);
      return { message: 'Record deleted successfully', id };
    } catch (error) {
      if (error.name === 'CastError') {
        const castError = new Error('Invalid record ID format');
        castError.statusCode = 400;
        throw castError;
      }
      logger.error(`Error deleting record: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new RecordService();
