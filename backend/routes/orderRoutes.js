const express = require("express");

const Order = require("../models/Order");

const router = express.Router();

/* CREATE ORDER */

router.post("/create", async (req, res) => {
  try {
    const order = new Order(req.body);

    await order.save();

    res.status(201).json(order);
  } catch (err) {
    console.log(err);
  }
});

/* USER ORDERS */

router.get("/:userId", async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.params.userId,
    });

    res.status(200).json(orders);
  } catch (err) {
    console.log(err);
  }
});

/* ADMIN ORDERS */

router.get("/all/orders", async (req, res) => {
  try {
    const orders = await Order.find();

    res.status(200).json(orders);
  } catch (err) {
    console.log(err);
  }
});

/* UPDATE ORDER STATUS */

router.put("/:id", async (req, res) => {
  try {
    const order =
      await Order.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json(order);
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;