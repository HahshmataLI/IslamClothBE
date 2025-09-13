const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables from .env file (if you have one)
dotenv.config();

// MongoDB connection URI
// const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/IslamCloth';
const mongoURI = process.env.MONGO_URI || 'mongodb+srv://hashmatali:nona1212@cluster0.yh3jf.mongodb.net/IslamCloth';

// Function to connect to the database
const connectDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected successfully.');
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1); // Exit process with failure
  }
};

// Export the connection function
module.exports = connectDB;
