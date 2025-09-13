const mongoose = require("mongoose");

const FinancialRecordSchema = new mongoose.Schema({
  title: { type: String, required: true },
  amount: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model("FinancialRecord", FinancialRecordSchema);
