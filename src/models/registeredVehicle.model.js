import mongoose from "mongoose";

const registeredVehicleSchema = new mongoose.Schema({
  vendor_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  license_plate_no: {
    type: String,
  },
  registration_certificate: {
    type: String,
  },
  chassey_no: {
    type: String,
  },
  vehicle_type: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Vehicletype",
  }, //field name change
  vehicle_color: {
    type: String,
  },
  vehicle_brand_name: {
    type: String,
  },
  vehicle_year: {
    type: Number,
  },
  vehicle_model_name: {
    type: String,
  },
  description: {
    type: String,
  },
  pickup_location: {
    type: String,
  },
  vehicle_rate: {
    type: Number,
    min: 0,
  },
  vehicle_booking_status: {
    type: String,
    enum: ["Available", "Booked", "Maintenance"],
    default: "Available",
  },
  approval_status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending",
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
  },
  fueltype: {
    type: String,
  },
  transmission: {
    type: String,
  },
  seatingcapacity: {
    type: Number,
    min: 1,
    validate: {
      validator: Number.isInteger,
      message: "Enter a valid seating capacity",
    },
  },
  vehicle_images: [
  {
    type: String,
  },
],
});

// Pre-hook to auto-populate references on all find operations
registeredVehicleSchema.pre(/^find/, function() {
  this.populate("vendor_id").populate("vehicle_type");
});

export default mongoose.models.Registeredvehicle || mongoose.model("Registeredvehicle", registeredVehicleSchema);
