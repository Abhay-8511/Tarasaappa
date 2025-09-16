const express = require("express");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const router = express.Router();

router.post("/checkout", async (req, res) => {
  const { userId, sessionId } = req.body;
  const cart = await Cart.findOne({ $or: [{ userId }, { sessionId }] }).populate("items.productId");

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ error: "Cart is empty" });
  }

  const total = cart.items.reduce((sum, item) => sum + item.productId.price * item.quantity, 0);

  const order = new Order({
    userId: userId || null,
    items: cart.items.map(i => ({
      productId: i.productId._id,
      quantity: i.quantity,
      price: i.productId.price
    })),
    total
  });

  await order.save();
  cart.items = [];
  await cart.save();

  res.json({ message: "✅ Order placed successfully", order });
});

module.exports = router;
