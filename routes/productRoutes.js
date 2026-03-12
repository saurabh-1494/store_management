const express = require('express');
const router = express.Router();
const {
  addProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchByName,
  filterByCategory,
} = require('../controllers/productController');

// Search and filter routes (must be before /:id to avoid conflict)
router.get('/search', searchByName);
router.get('/category', filterByCategory);

// CRUD routes
router.post('/', addProduct);
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

module.exports = router;
