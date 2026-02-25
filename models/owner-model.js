const mongoose = require("mongoose");

const ownerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    contact: {
      type: String,
    },

    picture: {
      type: String,
      default: "/images/default-owner.png",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Owner", ownerSchema);