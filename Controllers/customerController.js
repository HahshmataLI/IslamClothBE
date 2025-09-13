const { body, validationResult } = require('express-validator');
const Customer = require('../Models/customer'); 

// Get all customers
exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
// Get a customer by ID
exports.getCustomerById = async (req, res) => {
  try {
    const customerId = req.params.id;
    const customer = await Customer.findById(customerId);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// Add a new customer with validation
exports.addCustomer = [
  // Validation rules
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Invalid email format'),
  body('phone').notEmpty().withMessage('Phone is required'),

  // Handle request
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const newCustomer = new Customer(req.body);
      const savedCustomer = await newCustomer.save();
      res.json(savedCustomer);
    } catch (error) {
      console.error('Error adding customer:', error);
      res.status(500).json({ message: 'Server Error' });
    }
  }
];

// Update a customer by ID with validation
exports.updateCustomer = [
  body('email').optional().isEmail().withMessage('Invalid email format'),

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updatedCustomer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(updatedCustomer);
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  }
];

// Delete customer by ID
exports.deleteCustomer = async (req, res) => {
  try {
    const customerId = req.params.id;
    const customer = await Customer.findByIdAndDelete(customerId);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
