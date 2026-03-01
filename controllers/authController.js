const bcrypt = require("bcrypt");
const userModel = require("../models/user-model");
const generateToken = require("../utils/generateToken");

// REGISTER
const registerUser = async (req, res) => {
  try {
    const { email, password, fullName } = req.body;

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await userModel.create({
      fullName,
      email,
      password: hashedPassword
    });

    res.status(201).json(user);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LOGIN
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Wrong password" });
    }

    const token = generateToken(user);

    res.cookie("token", token, {
      httpOnly: true
    });

    res.status(200).json({
      message: "Login successful"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//Logout logic
  const logoutUser = (req, res) => {
    res.clearCookie("token");   // removes JWT cookie
    req.flash("success", "Logged out successfully");
    res.redirect("/");
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser
};