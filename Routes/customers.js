const express = require('express');
const router = express.Router();
const customerController = require('../Controllers/customerController');

// Define routes
router.get('/get-customer', customerController.getCustomers);
router.post('/add-customer', customerController.addCustomer);
router.put('/edit-customer/:id', customerController.updateCustomer);
router.get('/get-customer/:id', customerController.getCustomerById);
router.delete('/delete-customer/:id', customerController.deleteCustomer);

module.exports = router;
