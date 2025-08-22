const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');
const Asset = require('../models/Asset');
const AuditLog = require('../models/AuditLog');
const { requireRole } = require('../middleware/rbac');
const mongoose = require('mongoose');

router.post('/', requireRole('admin','base_commander','logistics_officer'), async (req,res)=>{
  const session = await mongoose.startSession();
  try{
    session.startTransaction();
    const { assetId, baseId, assignedTo, quantity } = req.body;
    if(!assetId || !baseId) throw new Error('assetId and baseId required');
    if(quantity <= 0) throw new Error('Invalid quantity');
    const asset = await Asset.findById(assetId).session(session);
    const pb = asset.perBase.find(p=>p.base.toString()===baseId);
    if(!pb || pb.quantity < quantity) throw new Error('Insufficient quantity');
    pb.quantity -= quantity;
    await asset.save({ session });
    const assignment = await Assignment.create([{
      asset: assetId, base: baseId, assignedTo, quantity, assignedBy: req.user._id
    }], { session });
    await AuditLog.create([{
      user: req.user._id, action: 'ASSIGN_CREATE', details: { assetId, baseId, assignedTo, quantity }
    }], { session });
    await session.commitTransaction();
    session.endSession();
    res.json({ success: true, assignment: assignment[0] });
  }catch(err){ await session.abortTransaction(); session.endSession(); res.status(400).json({ message: err.message }); }
});

router.get('/', async (req,res)=>{
  const results = await Assignment.find().populate('asset base assignedBy');
  res.json(results);
});

module.exports = router;
