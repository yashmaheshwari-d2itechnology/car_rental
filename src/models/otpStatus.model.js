import mongoose from "mongoose";

const otpStatusSchema = new mongoose.Schema({
  phone: {
    type: String,
    match: [/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"],
  },
  email: {
    type: String,
    match: [/.+@.+\..+/, "Please enter a valid email address"],
    default: null,
  },
  otp: {
    type: Number,
    min: 100000,
    max: 999999,
    validate: {
      validator: Number.isInteger,
      message: "OTP must be an integer",
    },
  },
  attempt_count: {
    type: Number,
    min: 0,
  },
  max_attempts: {
    type: Number,
    max: 3,
  },
  is_verified: {
    type: Boolean,
    default: false,
  },
  expire_time: {
    type: Date,
  },
  create_time: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Otpstatus || mongoose.model("Otpstatus", otpStatusSchema);
