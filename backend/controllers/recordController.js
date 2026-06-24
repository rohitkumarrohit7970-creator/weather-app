const recordService = require('../services/recordService');
const { validateRecordCreation } = require('../validations/recordValidation');
const { createCsv } = require('../utils/csvExport');
const { createJson } = require('../utils/jsonExport');
const WeatherRecord = require('../models/WeatherRecord');
const logger = require('../config/logger');

const createRecord = async (req, res, next) => {
  try {
    const record = await recordService.createRecord(req.body);
    res.status(201).json({
      success: true,
      message: 'Record created successfully',
      data: record
    });
  } catch (error) {
    next(error);
  }
};

const getRecords = async (req, res, next) => {
  try {
    const result = await recordService.getRecords(req.query);
    res.status(200).json({
      success: true,
      message: 'Records retrieved successfully',
      data: result.records,
      pagination: result.pagination
    });
  } catch (error) {
    next(error);
  }
};

const getRecordById = async (req, res, next) => {
  try {
    const record = await recordService.getRecordById(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Record retrieved successfully',
      data: record
    });
  } catch (error) {
    next(error);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const record = await recordService.updateRecord(req.params.id, req.body);
    res.status(200).json({
      success: true,
      message: 'Record updated successfully',
      data: record
    });
  } catch (error) {
    next(error);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    const result = await recordService.deleteRecord(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Record deleted successfully',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

const exportCsv = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const filter = {};

    if (startDate && endDate) {
      filter.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const records = await WeatherRecord.find(filter).sort({ createdAt: -1 });
    const csvContent = createCsv(records);

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=weather_records.csv');
    res.status(200).send(csvContent);
  } catch (error) {
    next(error);
  }
};

const exportJson = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const filter = {};

    if (startDate && endDate) {
      filter.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const records = await WeatherRecord.find(filter).sort({ createdAt: -1 });
    const jsonContent = createJson(records);

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename=weather_records.json');
    res.status(200).send(jsonContent);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
  exportCsv,
  exportJson
};
