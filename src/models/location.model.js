import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
  location_name: {
    type: String,
  },
  vehicle_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Registeredvehicle",
  },
  location: {
    type: { type: String, enum: ["Point"] },
    coordinates: { type: [Number] },
  },
  location_time: {
    type: Date,
  },
});

locationSchema.index({ location: "2dsphere" });

// Pre-hook to auto-populate references on all find operations
locationSchema.pre(/^find/, function() {
  this.populate("vehicle_id");
});

export default mongoose.models.Location || mongoose.model("Location", locationSchema);
