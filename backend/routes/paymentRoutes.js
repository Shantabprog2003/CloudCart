const express = require("express");

const Stripe = require("stripe");

const stripe = Stripe("YOUR_STRIPE_SECRET_KEY");

const router = express.Router();

router.post("/checkout", async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],

      line_items: req.body.items,

      mode: "payment",

      success_url:
        "http://localhost:5173/success",

      cancel_url:
        "http://localhost:5173/cancel",
    });

    res.json({
      id: session.id,
    });
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;