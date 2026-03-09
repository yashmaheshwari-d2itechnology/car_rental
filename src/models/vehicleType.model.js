import mongoose from "mongoose";

const vehicleTypeSchema = new mongoose.Schema({
  vehicle_type: {
    type: String,
  },
  vehicle_type_status: {
    type: String,
    enum: ["Active", "Disabled"],
    default: "Active",
  },
});

export default mongoose.models.Vehicletype || mongoose.model("Vehicletype", vehicleTypeSchema);
