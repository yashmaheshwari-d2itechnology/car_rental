import mongoose from "mongoose";

const userTypeSchema = new mongoose.Schema({
  role: { 
    type: String, 
    enum: ["admin", "customer", "vendor"], 
  },
});

export default mongoose.models.Usertype || mongoose.model("Usertype", userTypeSchema);
