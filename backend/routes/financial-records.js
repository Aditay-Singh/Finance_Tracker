const express = require("express");
const FinancialRecordModel = require("../schema/financial-record");

const router = express.Router();

// Get all records
router.get("/", async (req, res) => {
  try {
    const records = await FinancialRecordModel.find({});
    res.status(200).json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new record
router.post("/", async (req, res) => {
  try {
    const newRecord = new FinancialRecordModel(req.body);
    const savedRecord = await newRecord.save();
    res.status(200).json(savedRecord);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a record by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedRecord = await FinancialRecordModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedRecord) return res.status(404).send("Record not found");
    res.status(200).json(updatedRecord);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a record by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedRecord = await FinancialRecordModel.findByIdAndDelete(req.params.id);
    if (!deletedRecord) return res.status(404).send("Record not found");
    res.status(200).json(deletedRecord);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
