const Product = require('../models/Product');

const getAllProducts = async () => {
  return await Product.findAll({
    order: [['createdAt', 'DESC']]
  });
};

const getProductById = async (id) => {
  return await Product.findByPk(id);
};

const createProduct = async (productData) => {
  return await Product.create(productData);
};

const updateProduct = async (id, updateData) => {
  const product = await Product.findByPk(id);
  if (!product) return null;
  
  const allowedUpdates = {};
  if (updateData.price !== undefined) allowedUpdates.price = updateData.price;
  if (updateData.stock !== undefined) allowedUpdates.stock = updateData.stock;
  
  await product.update(allowedUpdates);
  return product;
};

const deleteProduct = async (id) => {
  const product = await Product.findByPk(id);
  if (!product) return false;
  
  await product.destroy();
  return true;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
