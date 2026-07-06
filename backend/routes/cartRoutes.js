const express = require("express");

const Cart = require("../models/Cart");

const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add", verifyToken, async (req, res) => {
  try {
    const cartItem = new Cart(req.body);

    await cartItem.save();

    res.status(201).json({
      message: "Added To Cart",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.find({
      userId: req.params.userId,
    });

    res.status(200).json(cart);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

router.put("/increase/:id", async (req, res) => {
  try {
    const item = await Cart.findById(req.params.id);

    item.quantity += 1;

    await item.save();

    res.status(200).json(item);
  } catch (err) {
    console.log(err);
  }
});

router.put("/decrease/:id", async (req, res) => {
  try {
    const item = await Cart.findById(req.params.id);

    if (item.quantity > 1) {
      item.quantity -= 1;

      await item.save();
    }

    res.status(200).json(item);
  } catch (err) {
    console.log(err);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Item Removed",
    });
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;