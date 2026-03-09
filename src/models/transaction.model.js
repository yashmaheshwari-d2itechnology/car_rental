import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema({
  transaction_status: {
    type: String,
    enum: ["Pending", "Completed", "Failed"],
    default: "Pending",
  },
  total_amount: {
    type: Number,
    min: 0,
  },
  payment_method: {
    type: String,
    enum: ["COD"],
  },
  transaction_date: {
    type: Date,
  },
});

export default mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema);
