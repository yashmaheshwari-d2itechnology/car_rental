import mongoose from "mongoose";

const registeredVehicleSchema = new mongoose.Schema({
  vendor_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  license_plate_no: {
    type: String,
  },
  registration_no: {
    type: String,
  },
  chassey_no: {
    type: String,
  },
  vehicle_type: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Vehicletype",
  }, //field name change
  vehicle_model: {
    type: String,
  },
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
  vehicle_rate: {
    type: Number,
    min: 0,
  },
  vehicle_booking_status: {
    type: String,
    enum: ["Available", "Booked", "Maintenance"],
  },
  vehicle_specification: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Vehiclespecification",
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
  },
});

// Pre-hook to auto-populate references on all find operations
registeredVehicleSchema.pre(/^find/, function() {
  this.populate("vendor_id").populate("vehicle_type").populate("vehicle_specification");
});

export default mongoose.models.Registeredvehicle || mongoose.model("Registeredvehicle", registeredVehicleSchema);
