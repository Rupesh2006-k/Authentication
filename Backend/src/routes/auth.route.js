const express = require("express");
const router = express.Router();
const passport = require("passport");
const jwt = require("jsonwebtoken");

/* 1️⃣ Redirect to Google login */
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

/* 2️⃣ Google callback */
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const token = jwt.sign(req.user, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.cookie("token", token, {});

    // redirect to frontend dashboard
    res.redirect("http://localhost:5173/dashboard");
  }
);

/* 3️⃣ Get logged-in user info */
router.get("/me", (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log(decoded);
    console.log("====================================");

    res.json({
      id: decoded.id,
      displayName: decoded.displayName,
      familyName: decoded.name?.familyName,
      givenName: decoded.name?.givenName,
      email: decoded.emails?.[0]?.value,
      photo: decoded.photos?.[0]?.value || null, // <-- make sure URL is sent
      provider: decoded.provider,
    });
  } catch (err) {
    console.error(err);
    res.status(401).json({ message: "Invalid token" });
  }
});

module.exports = router;
