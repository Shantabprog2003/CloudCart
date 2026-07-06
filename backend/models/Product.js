/* backend/models/Product.js */

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
    },

    image: {
      type: String,

      default:
        "https://via.placeholder.com/500",
    },

    category: {
      type: String,
      required: true,
    },

    stock: {
      type: Number,
      default: 0,
    },

    brand: {
      type: String,

      default: "CloudCart",
    },

    ratings: {
      type: Number,

      default: 0,
    },

    numReviews: {
      type: Number,

      default: 0,
    },

    featured: {
      type: Boolean,

      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Product",
  productSchema
);