const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Purchase = require('../models/Purchase');
const Asset = require('../models/Asset');
const AuditLog = require('../models/AuditLog');
const { requireRole } = require('../middleware/rbac');

router.post('/', requireRole('admin','logistics_officer'), async (req,res)=>{
  const session = await mongoose.startSession();
  try{
    session.startTransaction();
    const { assetId, baseId, quantity, invoiceRef } = req.body;
    if(!assetId || !baseId) throw new Error('assetId and baseId required');
    if(quantity <= 0) throw new Error('Quantity must be positive');
    const asset = await Asset.findById(assetId).session(session);
    if(!asset) throw new Error('Asset not found');
    const pb = asset.perBase.find(p=>p.base.toString()===baseId);
    if(pb) pb.quantity += quantity;
    else asset.perBase.push({ base: baseId, quantity });
    asset.totalQuantity = (asset.totalQuantity || 0) + quantity;
    await asset.save({ session });

    const purchase = await Purchase.create([{
      asset: assetId, base: baseId, quantity, purchasedBy: req.user._id, invoiceRef
    }], { session });

    await AuditLog.create([{
      user: req.user._id, action: 'PURCHASE_CREATE', details: { assetId, baseId, quantity, invoiceRef }
    }], { session });

    await session.commitTransaction();
    session.endSession();
    res.json({ success: true, purchase: purchase[0] });
  }catch(err){
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req,res)=>{
  const { base, from, to } = req.query;
  const q = {};
  if(base) q.base = base;
  if(from || to) q.date = {};
  if(from) q.date.$gte = new Date(from);
  if(to) q.date.$lte = new Date(to);
  const results = await Purchase.find(q).populate('asset base purchasedBy');
  res.json(results);
});

module.exports = router;
