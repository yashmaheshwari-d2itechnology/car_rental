import mongoose from "mongoose";

const userBookingSchema = new mongoose.Schema({
  registered_vehicle: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Registeredvehicle",
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  booking_start_date: {
    type: Date,
  },
  booking_end_date: {
    type: Date,
  },
  booking_status: {
    type: String,
    enum: ["Pending", "Confirmed", "Cancelled"],
    default: "Pending",
  },
  booking_pickup_location: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Location",
  },
  booking_drop_location: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Location",
  },
  transaction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Transaction",
  },
  otp_status: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Otpstatus",
  },
});

// Pre-hook to auto-populate references on all find operations
userBookingSchema.pre(/^find/, function() {
  this.populate("registered_vehicle")
    .populate("user")
    .populate("booking_pickup_location")
    .populate("booking_drop_location")
    .populate("transaction")
    .populate("otp_status");
});

export default mongoose.models.Userbooking || mongoose.model("Userbooking", userBookingSchema);
