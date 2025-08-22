const mongoose = require('mongoose');
const baseSchema = new mongoose.Schema({ name: String, code: String, location: String }, { timestamps: true });
module.exports = mongoose.model('Base', baseSchema);
