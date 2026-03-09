import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  user_type: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usertype",
  },
  session_token: {
    type: String,
  },
  expire_time: {
    type: Date,
  },
  create_time: {
    type: Date,
  },
  is_expired: {
    type: Boolean,
    default: false,
  },
});

// Pre-hook to auto-populate references on all find operations
sessionSchema.pre(/^find/, function() {
  this.populate("user_id").populate("user_type");
});

export default mongoose.models.Session || mongoose.model("Session", sessionSchema);
