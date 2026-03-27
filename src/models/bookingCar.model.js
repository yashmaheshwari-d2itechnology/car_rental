import mongoose from "mongoose";

const bookingCarSchema = new mongoose.Schema({
  userId: String,
  carId: String,
  startTime: Date,
  endTime: Date,
  totalPrice: Number,
  status: {
    type: String,
    default: "pending",
  },
});

export default mongoose.models.bookingCar ||
  mongoose.model("bookingCar", bookingCarSchema);