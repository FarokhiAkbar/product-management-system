const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const upload = require('../middlewares/uploadMiddleware');
const asyncHandler = require('express-async-handler');

// GET all products
router.get('/', asyncHandler(productController.getAllProducts));

// POST create a new product
router.post('/', upload.single('image'), asyncHandler(productController.createProduct));

// PUT update an existing product
router.put('/:id', upload.single('image'), asyncHandler(productController.updateProduct));

// DELETE a product
router.delete('/:id', asyncHandler(productController.deleteProduct));

module.exports = router;
