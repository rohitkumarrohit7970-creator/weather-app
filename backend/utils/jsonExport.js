const createJson = (records) => {
  return JSON.stringify(records, null, 2);
};

module.exports = { createJson };
