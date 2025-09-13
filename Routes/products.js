const express = require('express');
const router = express.Router();
const productController = require('../Controllers/productController');

router.get('/get-products-by-category/:categoryId', productController.getProductsByCategory);
router.get('/get-products', productController.getProducts);
router.get('/get-product/:id', productController.getProductById);
router.post('/add-product', productController.addProduct);
router.put('/update-product/:id', productController.updateProduct);
router.delete('/delete-product/:id', productController.deleteProduct);

module.exports = router;

