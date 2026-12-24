const express = require('express');
const router = express.Router();

const {
  getAllProducts,
  getProductById,
  addProduct
} = require('../controllers/productController');

// Routes only define the path and call the controller
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', addProduct);

module.exports = router;
