const express = require('express');
const router = express.Router();
const Asset = require('../models/Asset');
const { requireRole } = require('../middleware/rbac');

router.get('/', async (req,res)=>{
  const assets = await Asset.find().populate('perBase.base');
  res.json(assets);
});

router.post('/', requireRole('admin'), async (req,res)=>{
  const { code, name, type, specs } = req.body;
  const a = await Asset.create({ code, name, type, specs });
  res.json(a);
});

module.exports = router;
