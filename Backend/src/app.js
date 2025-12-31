require("dotenv").config();
const express = require("express");
const passport = require("./config/passport"); 
const authRoutes = require("./routes/auth.route");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true, 
  })
);
app.use(passport.initialize());

// Routes
app.use("/auth", authRoutes);

// Test
app.get("/", (req, res) => res.send("API running..."));

// Error
app.get("/error", (req, res) => res.send("Something went wrong"));

module.exports = app;
