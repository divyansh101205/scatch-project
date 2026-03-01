const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const path = require("path");
require("dotenv").config();
const session = require("express-session");
const flash = require("connect-flash");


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
app.use("/uploads", express.static("uploads"));




app.use(session({
  secret: "mysupersecretkey",
  resave: false,
  saveUninitialized: false
}));

app.use(flash());

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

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
  res.render("index");
});

// ✅ Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});