const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");

// CREATE OWNER
router.post("/create", async function (req, res) {
  try {
    // Check if owner already exists
    let owners = await ownerModel.find();

    if (owners.length > 0) {
      return res
        .status(503)
        .send("You don't have permission to create a new owner.");
    }

    // Get data from body
    let { fullName, email, password } = req.body;

    // Create owner
    let createdOwner = await ownerModel.create({
      fullName,
      email,
      password,
    });

    res.status(201).send(createdOwner);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// TEST ROUTE
router.get("/", function (req, res) {
  res.send("Hey it's working");
});

router.get("/admin", (req, res) => {
    res.render("createproducts");
});


module.exports = router;