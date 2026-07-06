const express = require("express");

const Product = require("../models/Product");

const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

/* ADD PRODUCT */

router.post("/add", verifyToken, async (req, res) => {
  try {
    const product = new Product({
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      image: req.body.image,
      category: req.body.category,
      stock: req.body.stock,
    });

    await product.save();

    res.status(201).json({
      message: "Product Added",
      product,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

/* GET PRODUCTS */

router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json(products);
  } catch (err) {
    console.log(err);
  }
});

/* DELETE PRODUCT */

router.delete("/:id", verifyToken, async (req, res) => {
  try {
    await Product.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message: "Product Deleted",
    });
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;