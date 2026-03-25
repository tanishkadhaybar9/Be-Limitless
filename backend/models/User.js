const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  ageGroup: { type: String, required: true },
  mobile: { type: String, required: true },
  disabilityType: { type: String, required: true },
  familyInfo: { type: String },
  additionalInfo: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
