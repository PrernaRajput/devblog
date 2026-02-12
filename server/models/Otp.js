const mongoose = require("mongoose");

const OtpSchema = new mongoose.Schema({
  identifier: {
    type: String,
    required: true
  },
  otp: {
    type: String,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expires: 0 } // 🔥 TTL index
  }
});

module.exports = mongoose.model("Otp", OtpSchema);
