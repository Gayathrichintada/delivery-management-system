const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  customerName: String,
  pickupAddress: String,
  deliveryAddress: String,
  items: Array,
  distance: Number,
  eta: Number,
  status: { type: String, default: "Placed" }
});
module.exports = mongoose.model("Order", orderSchema)