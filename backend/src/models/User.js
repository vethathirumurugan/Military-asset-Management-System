const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin','base_commander','logistics_officer'], required: true },
  base: { type: mongoose.Schema.Types.ObjectId, ref: 'Base' }
}, { timestamps: true });
module.exports = mongoose.model('User', userSchema);

