const express = require('express');
const router = express.Router();
const cropController = require('../controllers/cropController');

// POST /api/crops
router.post('/', cropController.recommendCrops);

module.exports = router;