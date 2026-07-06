const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: String,

    products: Array,

    totalAmount: Number,

    paymentStatus: {
      type: String,
      default: "Pending",
    },

    orderStatus: {
      type: String,
      default: "Processing",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Order",
  orderSchema
);