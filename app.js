const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const path = require("path");
require("dotenv").config();

// ✅ Database Connection
require("./config/mongoose-connection");

// ✅ Import Routes
const ownersRouter = require("./routes/ownerRoutes");
const usersRouter = require("./routes/usersRoutes");
const productsRouter = require("./routes/productsRoutes");

// ✅ Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ✅ Static Folder
app.use(express.static(path.join(__dirname, "public")));

// ✅ View Engine
app.set("view engine", "ejs");

// ✅ Routes
app.use("/owners", ownersRouter);
app.use("/users", usersRouter);
app.use("/products", productsRouter);

// ✅ Basic Route (for testing)
app.get("/", (req, res) => {
  res.send("Premium Bookshop Backend Running 🚀");
});

// ✅ Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});