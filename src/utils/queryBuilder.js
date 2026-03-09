const createRecord = async function (COLLECTION_NAME, data) {
  try {
    return await COLLECTION_NAME.create(data);
  } catch (error) {
    console.error("Create Record Error:", error);
    throw error;
  }
};

const getRecordByKey = async function (COLLECTION_NAME, filter, exclude_fields = "") {
  try {
    return await COLLECTION_NAME.findOne(filter).select(exclude_fields);
  } catch (error) {
    console.error("Get Record Error:", error);
    throw error;
  }
};

const getAllRecords = async function (COLLECTION_NAME, filter = {}, exclude_fields = "") {
  try {
    return await COLLECTION_NAME.find(filter).select(exclude_fields);
  } catch (error) {
    console.error("Get All Records Error:", error);
    throw error;
  }
};

const updateRecordByKey = async function (COLLECTION_NAME, filter, update, exclude_fields = "") {
  try {
    return await COLLECTION_NAME.findOneAndUpdate(filter, update, {new: true,}).select(exclude_fields);
  } catch (error) {
    console.error("Update Record Error:", error);
    throw error;
  }
};

const deleteRecordByKey = async function (COLLECTION_NAME, filter) {
  try {
    return await COLLECTION_NAME.findOneAndDelete(filter);
  } catch (error) {
    console.error("Delete Record Error:", error);
    throw error;
  }
};

const countRecords = async function (COLLECTION_NAME, filter = {}) {
  try {
    return await COLLECTION_NAME.countDocuments(filter);
  } catch (error) {
    console.error("Count Records Error:", error);
    throw error;
  }
};

const getPaginatedRecords = async function (COLLECTION_NAME, filter = {}, page = 1, limit = 10, exclude_fields = "") {
  try {
    const skip = (page - 1) * limit;
    return await COLLECTION_NAME.find(filter).skip(skip).limit(limit).select(exclude_fields);
  } catch (error) {
    console.error("Pagination Error:", error);
    throw error;
  }
};

const searchRecords = async function (COLLECTION_NAME, field, keyword, exclude_fields = "") {
  try {
    return await COLLECTION_NAME.find({[field]: { $regex: keyword, $options: "i" },}).select(exclude_fields);
  } catch (error) {
    console.error("Search Error:", error);
    throw error;
  }
};

const recordExists = async function (COLLECTION_NAME, filter) {
  try {
    const record = await COLLECTION_NAME.exists(filter);
    return !!record;
  } catch (error) {
    console.error("Exists Check Error:", error);
    throw error;
  }
};

export {
  createRecord,
  getRecordByKey,
  getAllRecords,
  updateRecordByKey,
  deleteRecordByKey,
  countRecords,
  getPaginatedRecords,
  searchRecords,
  recordExists
};