const mongoose = require('mongoose');
const transferSchema = new mongoose.Schema({
  asset: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset' },
  fromBase: { type: mongoose.Schema.Types.ObjectId, ref: 'Base' },
  toBase: { type: mongoose.Schema.Types.ObjectId, ref: 'Base' },
  quantity: Number,
  initiatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['initiated','in_transit','completed','rejected'], default: 'initiated' },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('Transfer', transferSchema);
