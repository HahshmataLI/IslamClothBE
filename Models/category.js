const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  image: { 
    data: Buffer, 
    contentType: String 
  },
});

module.exports = mongoose.model('Category', CategorySchema);
