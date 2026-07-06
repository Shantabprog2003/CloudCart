const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

/* ROUTES */

const authRoutes = require("./routes/authRoutes");

const productRoutes = require("./routes/productRoutes");

const cartRoutes = require("./routes/cartRoutes");

const wishlistRoutes = require("./routes/wishlistRoutes");

const orderRoutes = require("./routes/orderRoutes");

const paymentRoutes = require("./routes/paymentRoutes");
const userRoutes = require("./routes/userRoutes");
/* APP */

const app = express();

/* MIDDLEWARE */

app.use(cors());

app.use(express.json());

/* DATABASE CONNECTION */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Database Connected");
  })
  .catch((err) => {
    console.log(err);
  });

/* API ROUTES */

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/wishlist", wishlistRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/payment", paymentRoutes);
app.use("/api/users", userRoutes);
/* TEST ROUTE */

app.get("/", (req, res) => {
  res.send("CloudCart X Backend Running");
});

/* SERVER */

const PORT = 8000;

app.listen(PORT, () => {
  console.log(`Server Running On ${PORT}`);
});