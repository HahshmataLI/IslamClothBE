const express = require('express');
const router = express.Router();
const orderController = require('../Controllers/orderController');
const authMiddleware = require('../Middleware/authMiddleware');

router.post('/create-order', authMiddleware, orderController.createOrder);
router.get('/get-orders', authMiddleware, orderController.getOrders);
router.get('/get-order/:id', authMiddleware, orderController.getOrderById);
router.put('/update-order/:id', authMiddleware, orderController.updateOrderStatus);
router.delete('/delete-order/:id', authMiddleware, orderController.deleteOrder);

module.exports = router;
