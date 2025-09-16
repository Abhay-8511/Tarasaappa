const express = require("express");
const Artisan = require("../models/Artisan");
const router = express.Router();

router.get("/", async (req, res) => {
  const artisans = await Artisan.find();
  res.json(artisans);
});

router.post("/", async (req, res) => {
  const artisan = new Artisan(req.body);
  await artisan.save();
  res.json(artisan);
});

module.exports = router;
