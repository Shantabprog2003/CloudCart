const express = require("express");

const User = require("../models/User");

const router = express.Router();

/* GET ALL USERS */

router.get("/", async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json(users);
  } catch (err) {
    console.log(err);
  }
});

/* DELETE USER */

router.delete("/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message: "User Deleted",
    });
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;