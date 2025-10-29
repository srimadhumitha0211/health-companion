
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const BiometricReadingSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['heart-rate','spo2','steps','sleep','bp','temperature'], required: true },
  value: Schema.Types.Mixed,
  unit: String,
  source: String,
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('BiometricReading', BiometricReadingSchema);
