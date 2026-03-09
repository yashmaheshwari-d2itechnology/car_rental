import mongoose from "mongoose";

const userAddressSchema = new mongoose.Schema({
  plot_no: {
    type: String,
  },
  street: {
    type: String,
  },
  city: {
    type: String,
  },
  state: {
    type: String,
  },
  country: {
    type: String,
  },
  postal_code: {
    type: Number,
    min: 100000,
    max: 999999,
    validate: {
      validator: Number.isInteger,
      message: "Enter a valid zip code",
    },
  },
});

export default mongoose.models.Useraddress || mongoose.model("Useraddress", userAddressSchema);
