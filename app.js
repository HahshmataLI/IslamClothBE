const express = require('express');
const connectDB = require('./Config/db');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
dotenv.config();

const app = express();
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));
// Connect to the database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', require('./Routes/products'));
app.use('/api/customers', require('./Routes/customers'));
app.use('/api/sales', require('./Routes/sales'));
app.use('/api/categories', require('./Routes/categories'));
app.use('/api/auth', require('./Routes/users')); // Add this line
app.use('/api/orders', require('./Routes/orders'));

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
