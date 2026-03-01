const mongoose = require("mongoose");

const productsSchema = new mongoose.Schema({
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

    bgcolor: {
        type: String,
        default: "#ffffff",
    },

    panelcolor: {
        type: String,
        default: "#f3f4f6",
    },

    textcolor: {
        type: String,
        default: "#111827",
    }

}, { timestamps: true });

module.exports = mongoose.model("Product", productsSchema);