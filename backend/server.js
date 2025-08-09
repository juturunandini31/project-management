const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const PORT = process.env.PORT || 5000;
const productRoutes = require("./routes/productRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/products", productRoutes);
app.get("/", (req, res) => {
  res.json({ message: "Product Management API is running!" });
});
app.listen(PORT, () => {
  console.log(`Server running at: http://localhost:${PORT}`);
  console.log("Using in-memory storage (no MongoDB required)");
});
