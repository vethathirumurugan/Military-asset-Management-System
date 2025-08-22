const mongoose = require('mongoose');
const purchaseSchema = new mongoose.Schema({
  asset: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset' },
  base: { type: mongoose.Schema.Types.ObjectId, ref: 'Base' },
  quantity: Number,
  purchasedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  invoiceRef: String,
  date: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('Purchase', purchaseSchema);
