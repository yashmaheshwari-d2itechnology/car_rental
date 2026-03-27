import mongoose from "mongoose"

const bookingSchema = new mongoose.Schema(
  {
    // 👤 who booked
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 🚗 which car
    vehicle_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RegisteredVehicle",
      required: true,
    },

    // 🧑‍💼 vendor (car owner)
    vendor_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 📅 booking dates
    start_date: {
      type: Date,
      required: true,
    },

    end_date: {
      type: Date,
      required: true,
    },

    // 📍 trip info
    from_location: {
      type: String,
      required: true,
      trim: true,
    },

    to_location: {
      type: String,
      required: true,
      trim: true,
    },

    // 💰 pricing
    total_price: {
      type: Number,
      required: true,
    },

    // 📊 status
    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Cancelled"],
      default: "Pending",
    },

    // 💳 payment status (future ready)
    payment_status: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending",
    },
  },
  {
    timestamps: true, // ✅ createdAt, updatedAt auto
  }
)

export default mongoose.models.Booking ||
  mongoose.model("Booking", bookingSchema)