const mongoose = require('mongoose');
const PolicySchema = new mongoose.Schema({
  userId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  fileName: String,
  rawText:  String,
  status:   { type: String, default: 'uploaded' },
}, { timestamps: true });
module.exports = mongoose.model('Policy', PolicySchema);