const mongoose = require("mongoose");
const Product = require("./models/Product");
const Artisan = require("./models/Artisan");

mongoose.connect("mongodb://localhost:27017/tarsh", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("🌱 Seeding data..."));

async function seed() {
  await Product.deleteMany();
  await Artisan.deleteMany();

  await Product.insertMany([
    { name: "Elegant Silk Saree", description: "Handwoven silk saree", price: 250, category: "sarees", color: ["red"], image: "images/product1.jpg", stock: 10, newArrival: true, bestSeller: false },
    { name: "Hand-Woven Kurta", description: "Traditional kurta", price: 120, category: "kurtas", color: ["blue"], image: "images/product2.jpg", stock: 15, newArrival: false, bestSeller: true },
    { name: "Artisanal Dupatta", description: "Dupatta crafted by artisans", price: 80, category: "dupattas", color: ["green"], image: "images/product3.jpg", stock: 20, newArrival: true, bestSeller: false }
  ]);

  await Artisan.insertMany([
    { name: "Artisan Name 1", bio: "Expert in silk weaving", craft: "Weaving", image: "images/artisan1.jpg", location: "India" },
    { name: "Artisan Name 2", bio: "Known for hand block printing", craft: "Block Printing", image: "images/artisan2.jpg", location: "India" }
  ]);

  console.log("✅ Seeding complete");
  mongoose.connection.close();
}

seed();
