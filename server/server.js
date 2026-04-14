require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// 🔥 TEMP ROUTE TO ADD PRODUCTS
app.get("/add-products", async (req, res) => {
  const Product = require("./models/Product");

  await Product.insertMany([
    {
      name: "Cappuccino",
      price: 150,
      available: true,
      img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0"
    },
    {
      name: "Espresso",
      price: 90,
      available: true,
      img: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
    },
    {
      name: "Cold Coffee",
      price: 120,
      available: true,
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085"
    },
    {
      name: "Brownie",
      price: 90,
      available: true,
      img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
    },
    {
      name: "Chocolate Cake",
      price: 160,
      available: true,
      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587"
    },
    {
      name: "Sandwich",
      price: 120,
      available: true,
      img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
    },
    {
      name: "French Fries",
      price: 80,
      available: true,
      img: "https://images.unsplash.com/photo-1576107232684-1279f390859f"
    },
    {
      name: "Pizza",
      price: 220,
      available: true,
      img: "https://images.unsplash.com/photo-1601924582975-7aa6fbb0d4c8"
    },
    {
      name: "Matcha Latte",
      price: 150,
      available: true,
      img: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002"
    }
  ]);

  res.send("More products added 🔥");
});
// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});