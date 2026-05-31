const productService = require('../services/productService');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const getAllProducts = async (req, res, next) => {
  try {
    const products = await productService.getAllProducts();
    return sendSuccess(res, 200, 'Products fetched successfully', products);
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const { name, price, stock, category } = req.body;
    
    if (!name || price === undefined || stock === undefined || !category) {
      return sendError(res, 400, 'All fields (name, price, stock, category) are required');
    }
    
    const parsedPrice = Number(price);
    const parsedStock = Number(stock);
    
    if (isNaN(parsedPrice) || parsedPrice < 0) return sendError(res, 400, 'Price must be a valid positive number');
    if (isNaN(parsedStock) || parsedStock < 0) return sendError(res, 400, 'Stock must be a valid positive number');
    if (typeof name !== 'string' || name.trim() === '') return sendError(res, 400, 'Name must be a valid string');
    if (typeof category !== 'string' || category.trim() === '') return sendError(res, 400, 'Category must be a valid string');
    
    let imageUrl = null;
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }
    
    const product = await productService.createProduct({ 
      name: name.trim(), 
      price: parsedPrice, 
      stock: parsedStock, 
      category: category.trim(),
      imageUrl
    });
    
    return sendSuccess(res, 201, 'Product created successfully', product);
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { price, stock } = req.body;
    
    const parsedId = Number(id);
    if (isNaN(parsedId) || parsedId <= 0) return sendError(res, 400, 'Invalid product ID');
    
    const updateData = {};
    if (price !== undefined) {
      const parsedPrice = Number(price);
      if (isNaN(parsedPrice) || parsedPrice < 0) return sendError(res, 400, 'Price must be a valid positive number');
      updateData.price = parsedPrice;
    }
    
    if (stock !== undefined) {
      const parsedStock = Number(stock);
      if (isNaN(parsedStock) || parsedStock < 0) return sendError(res, 400, 'Stock must be a valid positive number');
      updateData.stock = parsedStock;
    }
    
    if (req.file) {
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }
    
    const updatedProduct = await productService.updateProduct(parsedId, updateData);
    
    if (!updatedProduct) {
      return sendError(res, 404, 'Product not found');
    }
    
    return sendSuccess(res, 200, 'Product updated successfully', updatedProduct);
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const parsedId = Number(id);
    if (isNaN(parsedId) || parsedId <= 0) return sendError(res, 400, 'Invalid product ID');
    
    const success = await productService.deleteProduct(parsedId);
    
    if (!success) {
      return sendError(res, 404, 'Product not found');
    }
    
    return sendSuccess(res, 200, 'Product deleted successfully');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct
};
