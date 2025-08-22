const mongoose = require('mongoose');
const assignmentSchema = new mongoose.Schema({
  asset: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset' },
  base: { type: mongoose.Schema.Types.ObjectId, ref: 'Base' },
  assignedTo: { type: String },
  quantity: Number,
  assignedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['assigned','expended','returned'], default: 'assigned' },
  date: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('Assignment', assignmentSchema);
