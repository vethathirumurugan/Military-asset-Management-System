const mongoose = require('mongoose');
const assetSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: String,
  type: String,
  specs: mongoose.Schema.Types.Mixed,
  totalQuantity: { type: Number, default: 0 },
  perBase: [{ base: { type: mongoose.Schema.Types.ObjectId, ref: 'Base' }, quantity: Number }]
}, { timestamps: true });
module.exports = mongoose.model('Asset', assetSchema);
