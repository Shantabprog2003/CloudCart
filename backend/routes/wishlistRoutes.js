const express = require("express");

const Wishlist = require("../models/Wishlist");

const router = express.Router();

router.post("/add", async (req, res) => {
  try {
    const item = new Wishlist(req.body);

    await item.save();

    res.status(201).json({
      message: "Added To Wishlist",
    });
  } catch (err) {
    console.log(err);
  }
});

router.get("/:userId", async (req, res) => {
  try {
    const items = await Wishlist.find({
      userId: req.params.userId,
    });

    res.status(200).json(items);
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;