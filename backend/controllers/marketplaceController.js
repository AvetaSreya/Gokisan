// In-memory storage for products and orders
let products = [];
let orders = [];

const getProducts = (req, res) => {
  res.json(products);
};

const addProduct = (req, res) => {
  try {
    const product = req.body;
    if (!product.name || !product.price) {
      return res.status(400).json({ error: 'Product name and price are required' });
    }
    product.id = products.length + 1; // Simple ID generation
    products.push(product);
    res.status(201).json({ message: 'Product added successfully', product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getOrders = (req, res) => {
  res.json(orders);
};

const placeOrder = (req, res) => {
  try {
    const order = req.body;
    if (!order.productId || !order.quantity) {
      return res.status(400).json({ error: 'Product ID and quantity are required' });
    }
    order.id = orders.length + 1; // Simple ID generation
    order.timestamp = new Date().toISOString();
    orders.push(order);
    res.status(201).json({ message: 'Order placed successfully', order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getProducts, addProduct, getOrders, placeOrder };