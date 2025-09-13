const express = require('express');
const router = express.Router();

const saleController = require('../Controllers/saleController');  // Ensure this path is correct

// Define routes
router.get('/get-sales', saleController.getSales);
router.post('/add-sale', saleController.addSale);
router.put('/edit-sale/:id', saleController.updateSale);
router.delete('/delete-sale/:id', saleController.deleteSale);
// Get sale by ID
router.get('/get-sale/:id', saleController.getSaleById);

module.exports = router;
