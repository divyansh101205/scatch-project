const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
    },

    discount: {
      type: Number,
      default: 0,
    },

    image: {
      type: String,
      required: true,
    },

    bgColor: {
      type: String,
      default: "#ffffff",
    },

    panelColor: {
      type: String,
      default: "#000000",
    },

    textColor: {
      type: String,
      default: "#000000",
    },

    description: {
      type: String,
    },

    stock: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);