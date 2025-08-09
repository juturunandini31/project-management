// backend/controllers/productController.js

// In-memory storage for products
let products = [
  {
    _id: "1",
    name: "Sample Product 1",
    price: 29.99,
    description: "This is a sample product for testing",
    category: "Electronics"
  },
  {
    _id: "2", 
    name: "Sample Product 2",
    price: 19.99,
    description: "Another sample product for testing",
    category: "Books"
  }
];

let nextId = 3;

const getProducts = async (req, res) => {
  try {
    // Sort products by price (low to high)
    const sortedProducts = [...products].sort((a, b) => a.price - b.price);
    res.json(sortedProducts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
};

const addProduct = async (req, res) => {
  const { name, price, description, category } = req.body;
  
  try {
    // Validate required fields
    if (!name || !price || !description || !category) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Validate price is a positive number
    if (isNaN(price) || parseFloat(price) <= 0) {
      return res.status(400).json({ error: "Price must be a positive number" });
    }

    const newProduct = {
      _id: nextId.toString(),
      name: name.trim(),
      price: parseFloat(price),
      description: description.trim(),
      category: category.trim()
    };

    products.push(newProduct);
    nextId++;

    res.status(201).json(newProduct);
  } catch (err) {
    res.status(400).json({ error: "Failed to add product" });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const initialLength = products.length;
    
    products = products.filter(product => product._id !== productId);
    
    if (products.length === initialLength) {
      return res.status(404).json({ error: "Product not found" });
    }
    
    res.status(200).json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete product" });
  }
};

module.exports = { getProducts, addProduct, deleteProduct };
