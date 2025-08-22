const mongoose = require('mongoose');

module.exports = async function connectDB(uri){
  await mongoose.connect(uri, { dbName: 'mil_asset_mgmt' });
  console.log('MongoDB connected');
  console.log("Connected to DB:", mongoose.connection.name);
console.log('Collections:', Object.keys(mongoose.connection.collections));

}

