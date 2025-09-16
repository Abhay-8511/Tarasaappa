const mongoose = require("mongoose");

const artisanSchema = new mongoose.Schema({
  name: String,
  bio: String,
  craft: String,
  image: String,
  location: String
});

module.exports = mongoose.model("Artisan", artisanSchema);
