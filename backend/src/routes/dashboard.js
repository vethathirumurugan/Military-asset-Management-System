const express = require('express');
const router = express.Router();
const Purchase = require('../models/Purchase');
const Transfer = require('../models/Transfer');
const Assignment = require('../models/Assignment');
const Asset = require('../models/Asset');
const mongoose = require('mongoose');

// simplified metrics endpoint
router.get('/', async (req,res)=>{
  const { base, from, to } = req.query;
  const fromD = from ? new Date(from) : new Date('1970-01-01');
  const toD = to ? new Date(to) : new Date();

  // purchases
  const purchases = await Purchase.aggregate([
    { $match: { base: base ? mongoose.Types.ObjectId(base) : { $exists: true }, date: { $gte: fromD, $lte: toD } } },
    { $group: { _id: null, qty: { $sum: '$quantity' } } }
  ]);
  const purchaseQty = purchases[0]?.qty || 0;

  // transfers in
  const transfersIn = await Transfer.aggregate([
    { $match: { toBase: base ? mongoose.Types.ObjectId(base) : { $exists: true }, timestamp: { $gte: fromD, $lte: toD }, status: 'completed' } },
    { $group: { _id: null, qty: { $sum: '$quantity' } } }
  ]);
  const transferInQty = transfersIn[0]?.qty || 0;

  const transfersOut = await Transfer.aggregate([
    { $match: { fromBase: base ? mongoose.Types.ObjectId(base) : { $exists: true }, timestamp: { $gte: fromD, $lte: toD }, status: 'completed' } },
    { $group: { _id: null, qty: { $sum: '$quantity' } } }
  ]);
  const transferOutQty = transfersOut[0]?.qty || 0;

  const assignments = await Assignment.aggregate([
    { $match: { base: base ? mongoose.Types.ObjectId(base) : { $exists: true }, date: { $gte: fromD, $lte: toD } } },
    { $group: { _id: null, qty: { $sum: '$quantity' } } }
  ]);
  const assignedQty = assignments[0]?.qty || 0;

  // compute closing via asset totalQuantity (simple)
  const assets = await Asset.find();
  let total = 0;
  assets.forEach(a=> total += a.totalQuantity || 0);

  res.json({ opening: 'Use snapshots for accurate opening', closing: total, net: purchaseQty + transferInQty - transferOutQty, purchases: purchaseQty, transferIn: transferInQty, transferOut: transferOutQty, assigned: assignedQty });
});

module.exports = router;
