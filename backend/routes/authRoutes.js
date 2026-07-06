/* backend/routes/authRoutes.js */

const express = require("express");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();

/* ========================= */
/* REGISTER */
/* ========================= */

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    /* CHECK USER */

    const existingUser = await User.findOne({
      email,
    });

    if (existingUser) {
      return res.status(400).json({
        message: "User Already Exists",
      });
    }

    /* HASH PASSWORD */

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    /* ADMIN AUTO CREATION */

    const role =
      email === "superadmin@admin.com"
        ? "admin"
        : "customer";

    /* CREATE USER */

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role,
    });

    await user.save();

    res.status(201).json({
      success: true,
      message: "Registration Successful",
      user,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

/* ========================= */
/* LOGIN */
/* ========================= */

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    /* FIND USER */

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    /* CHECK PASSWORD */

    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {
      return res.status(400).json({
        success: false,
        message: "Invalid Password",
      });
    }

    /* JWT TOKEN */

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      "secretkey",
      {
        expiresIn: "7d",
      }
    );

    /* RESPONSE */

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      user,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;