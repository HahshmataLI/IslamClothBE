const express = require('express');
const router = express.Router();
const multer = require('multer');
const categoryController = require('../Controllers/categoryController');

const storage = multer.memoryStorage(); // Store image in memory as a buffer
const upload = multer({ storage: storage });

router.get('/get-categories', categoryController.getCategories);
router.get('/get-category/:id', categoryController.getCategoryById);
router.post('/add-category', upload.single('image'), categoryController.addCategory);
router.put('/update-category/:id', upload.single('image'), categoryController.updateCategory);
router.delete('/delete-category/:id', categoryController.deleteCategory);

module.exports = router;
