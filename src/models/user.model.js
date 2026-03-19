import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    minlength: 2,
    maxlength: 50,
    default: null,
  },
  email: {
    type: String,
    match: [/.+@.+\..+/, "Please enter a valid email address"],
    default: null,
    unique: true,
  },
  phone: {
    type: String,
    match: [/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"],
    default: null,
    unique: true,
  },
  user_type: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Usertype",
    default: null,
  },
  driving_license_no: {
    type: String,
    default: null,
  },                                                                             
  aadhar_no: {
    type: String,
    match: [/^[0-9]{12}$/, "Please enter a valid 12-digit Aadhar number"],
    default: null,
  },
  pan_card_no: {
    type: String,
    match: [/^[A-Z]{5}[0-9]{4}[A-Z]$/, "Please enter a valid PAN card number"],
    default: null,
  },
  user_address: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Useraddress",
    default: null,
  },
  otp_status: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Otpstatus",
    default: null,
  },
  verification_status: {
    type: String,
    enum: ["Pending", "Verified", "Rejected"],
    default: "Pending",
  },
  additional_details: {
    type: String,
    default: null,
  },
});

// Pre-hook to auto-populate references on all find operations
userSchema.pre(/^find/, function() {
  this.populate("user_type").populate("user_address").populate("otp_status");
});

export default mongoose.models.User || mongoose.model("User", userSchema);
