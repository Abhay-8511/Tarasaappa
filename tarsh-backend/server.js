const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect("mongodb://localhost:27017/tarsh", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error(err));

// ✅ Import Routes
const productRoutes = require("./routes/products");
const artisanRoutes = require("./routes/artisans");
const userRoutes = require("./routes/users");
const orderRoutes = require("./routes/orders");
const cartRoutes = require("./routes/cart");

// ✅ Mount Routes
app.use("/api/products", productRoutes);
app.use("/api/artisans", artisanRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/cart", cartRoutes);

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
