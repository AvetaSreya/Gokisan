const express = require('express');
const router = express.Router();
const marketplaceController = require('../controllers/marketplaceController');

// GET /api/products
router.get('/products', marketplaceController.getProducts);

// POST /api/products
router.post('/products', marketplaceController.addProduct);

// GET /api/orders
router.get('/orders', marketplaceController.getOrders);

// POST /api/orders
router.post('/orders', marketplaceController.placeOrder);

module.exports = router;