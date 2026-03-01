const express = require("express");
const router = express.Router();

const upload = require("../config/multer"); // multer config
const productModel = require("../models/product-model");


// ✅ Test Route (Optional)
router.get("/", (req, res) => {
    res.send("Products route working");
});
router.get("/shop", async (req, res) => {
    const products = await productModel.find();
    res.render("shop", { products });
});

// ✅ Create Product Route
router.post("/create", upload.single("image"), async (req, res) => {
    try {
        const { name, price, discount, bgcolor, panelcolor, textcolor } = req.body;

        // Check if image is uploaded
        if (!req.file) {
            return res.status(400).send("Image is required");
        }

        // Create product in DB
        const product = await productModel.create({
            name,
            price,
            discount,
            bgcolor,
            panelcolor,
            textcolor,
            image: req.file.filename   // 🔥 store filename
        });

        console.log("Product created:", product);

        // Redirect after creation
        res.redirect("/products/shop"); // change to "/shop" if needed

    } catch (err) {
        console.error(err);
        res.status(500).send(err.message);
    }
});

module.exports = router;