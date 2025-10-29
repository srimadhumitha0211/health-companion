
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const HealthProfileSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  heightCm: Number,
  weightKg: Number,
  bloodType: String,
  conditions: [String],
  goals: Schema.Types.Mixed
}, { timestamps: true });
module.exports = mongoose.model('HealthProfile', HealthProfileSchema);
