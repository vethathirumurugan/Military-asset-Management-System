require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('./src/config/db');
const Base = require('./src/models/Base');
const User = require('./src/models/User');
const Asset = require('./src/models/Asset');

async function seed(){
  await connectDB(process.env.MONGO_URI);
  await Base.deleteMany({});
  await User.deleteMany({});
  await Asset.deleteMany({});

  const b1 = await Base.create({ name: 'Alpha Base', code: 'ALPHA', location: 'Sector 1' });
  const b2 = await Base.create({ name: 'Bravo Base', code: 'BRAVO', location: 'Sector 2' });

  const pHash = await bcrypt.hash('password123', 10);
  await User.create({ name:'Admin', email:'admin@example.com', passwordHash:pHash, role:'admin' });
  await User.create({ name:'Commander A', email:'commander@example.com', passwordHash:pHash, role:'base_commander', base: b1._id });
  await User.create({ name:'Logistics', email:'logistics@example.com', passwordHash:pHash, role:'logistics_officer', base: b1._id });

  await Asset.create({ code:'VEH-001', name:'Armored Vehicle', type:'vehicle', totalQuantity:10, perBase:[{ base: b1._id, quantity:6 }, { base: b2._id, quantity:4 }] });
  await Asset.create({ code:'WP-001', name:'Rifle', type:'weapon', totalQuantity:500, perBase:[{ base: b1._id, quantity:300 }, { base: b2._id, quantity:200 }] });

  console.log('Seed done');
  process.exit(0);
}
seed();
