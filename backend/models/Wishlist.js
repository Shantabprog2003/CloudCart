const mongoose = require("mongoose");

const wishlistSchema = new mongoose.Schema(
  {
    userId: String,

    productId: String,

    title: String,

    image: String,

    price: Number,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Wishlist",
  wishlistSchema
);