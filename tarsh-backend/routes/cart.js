const express = require("express");
const Cart = require("../models/Cart");
const router = express.Router();

async function findCart(userId, sessionId) {
  let cart = await Cart.findOne({ $or: [{ userId }, { sessionId }] }).populate("items.productId");
  if (!cart) {
    cart = new Cart({ userId, sessionId, items: [] });
    await cart.save();
  }
  return cart;
}

router.get("/", async (req, res) => {
  const { userId, sessionId } = req.query;
  const cart = await findCart(userId || null, sessionId || null);
  res.json(cart);
});

router.post("/add", async (req, res) => {
  const { userId, sessionId, productId, quantity } = req.body;
  let cart = await findCart(userId || null, sessionId || null);

  const index = cart.items.findIndex(i => i.productId.toString() === productId);
  if (index > -1) cart.items[index].quantity += quantity;
  else cart.items.push({ productId, quantity });

  cart.updatedAt = Date.now();
  await cart.save();
  res.json(cart);
});

router.post("/remove", async (req, res) => {
  const { userId, sessionId, productId } = req.body;
  let cart = await findCart(userId || null, sessionId || null);

  cart.items = cart.items.filter(i => i.productId.toString() !== productId);
  cart.updatedAt = Date.now();
  await cart.save();
  res.json(cart);
});

router.post("/clear", async (req, res) => {
  const { userId, sessionId } = req.body;
  let cart = await findCart(userId || null, sessionId || null);

  cart.items = [];
  cart.updatedAt = Date.now();
  await cart.save();
  res.json(cart);
});

module.exports = router;
