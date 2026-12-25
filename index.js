
// Import Express
const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Products array
let products = [
  { id: 1, name: "Laptop", price: 500000 },
  { id: 2, name: "Phone", price: 250000 }
];

// Home route
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// GET: Retrieve all products
app.get('/products', (req, res) => {
  res.json(products);
});

// POST: Create a new product
app.post('/products', (req, res) => {
  const { name, price } = req.body;

  if (!name || typeof name !== 'string' || !name.trim() ||
      price === undefined || typeof price !== 'number' ||
      !Number.isFinite(price) || price < 0) {
    return res.status(400).json({
      message: 'Please provide a valid product name and price'
    });
  }

  const newProduct = {
    id: products.length > 0
      ? Math.max(...products.map(p => p.id)) + 1
      : 1,
    name: name.trim(),
    price: price
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});

// PUT: Update a product
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  const { name, price } = req.body;

  if (!name || typeof name !== 'string' || !name.trim() ||
      price === undefined || typeof price !== 'number' ||
      !Number.isFinite(price) || price < 0) {
    return res.status(400).json({
      message: 'Please provide a valid product name and price'
    });
  }

  product.name = name.trim();
  product.price = price;

  res.json(product);
});

// DELETE: Remove a product
app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);

  const productExists = products.some(p => p.id === id);

  if (!productExists) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  products = products.filter(p => p.id !== id);

  res.json({
    message: 'Product deleted successfully'
  });
});

// Define port
const port = 3000;

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
