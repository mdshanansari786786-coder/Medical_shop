const mongoose = require('mongoose');

const msgSchema = new mongoose.Schema({
  email: { type: String, required: true },
  username: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Message', msgSchema);