import mongoose from "mongoose";

const vehicleSpecificationSchema = new mongoose.Schema({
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
});

export default mongoose.models.Vehiclespecification || mongoose.model("Vehiclespecification", vehicleSpecificationSchema);
