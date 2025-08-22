const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Transfer = require('../models/Transfer');
const Asset = require('../models/Asset');
const AuditLog = require('../models/AuditLog');
const { requireRole } = require('../middleware/rbac');

router.post('/', requireRole('admin','logistics_officer'), async (req,res)=>{
  const session = await mongoose.startSession();
  try{
    session.startTransaction();
    const { assetId, fromBase, toBase, quantity } = req.body;
    if(!assetId || !fromBase || !toBase) throw new Error('assetId, fromBase and toBase required');
    if(quantity <= 0) throw new Error('Invalid quantity');
    const asset = await Asset.findById(assetId).session(session);
    if(!asset) throw new Error('Asset not found');
    const fromPB = asset.perBase.find(p=>p.base.toString()===fromBase);
    if(!fromPB || fromPB.quantity < quantity) throw new Error('Insufficient quantity at fromBase');
    fromPB.quantity -= quantity;
    const transfer = await Transfer.create([{
      asset: assetId, fromBase, toBase, quantity, initiatedBy: req.user._id, status: 'in_transit'
    }], { session });
    await asset.save({ session });

    await AuditLog.create([{
      user: req.user._id, action: 'TRANSFER_INIT', details: { assetId, fromBase, toBase, quantity }
    }], { session });

    await session.commitTransaction();
    session.endSession();
    res.json({ success: true, transfer: transfer[0] });
  }catch(err){
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ message: err.message });
  }
});

// Mark transfer completed (receive at toBase)
router.post('/:id/complete', requireRole('admin','base_commander','logistics_officer'), async (req,res)=>{
  const session = await mongoose.startSession();
  try{
    session.startTransaction();
    const t = await Transfer.findById(req.params.id).session(session);
    if(!t) throw new Error('Transfer not found');
    if(t.status === 'completed') throw new Error('Already completed');
    const asset = await Asset.findById(t.asset).session(session);
    const toPB = asset.perBase.find(p=>p.base.toString()===t.toBase.toString());
    if(toPB) toPB.quantity += t.quantity;
    else asset.perBase.push({ base: t.toBase, quantity: t.quantity });
    t.status = 'completed';
    t.approvedBy = req.user._id;
    await asset.save({ session });
    await t.save({ session });
    await AuditLog.create([{
      user: req.user._id, action: 'TRANSFER_COMPLETE', details: { transferId: t._id }
    }], { session });
    await session.commitTransaction();
    session.endSession();
    res.json({ success: true, transfer: t });
  }catch(err){ await session.abortTransaction(); session.endSession(); res.status(400).json({ message: err.message }); }
});

router.get('/', async (req,res)=>{
  const results = await Transfer.find().populate('asset fromBase toBase initiatedBy approvedBy');
  res.json(results);
});

module.exports = router;
