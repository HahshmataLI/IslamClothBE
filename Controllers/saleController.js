const Sale = require('../Models/sale');
const Product = require('../Models/product');

// Add a new sale
exports.addSale = async (req, res) => {
  try {
    let totalProfit = 0;

    // Log the incoming request for debugging
    console.log('Incoming Request Data:', req.body);

    // Validate required fields
    if (!req.body.products || req.body.products.length === 0) {
      return res.status(400).json({ message: 'Products are required' });
    }
    if (!req.body.customer) {
      return res.status(400).json({ message: 'Customer is required' });
    }
    if (req.body.discount === undefined || req.body.discountType === undefined) {
      return res.status(400).json({ message: 'Discount and discount type are required' });
    }

    const saleProducts = [];
    let totalAmount = 0;

    // Process each product
    for (const soldProduct of req.body.products) {
      const product = await Product.findById(soldProduct.product);

      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }

      if (product.stock < soldProduct.quantity) {
        return res.status(400).json({ message: `Not enough stock for product: ${product.name}` });
      }

      if (soldProduct.quantity === undefined || soldProduct.price === undefined) {
        return res.status(400).json({ message: 'Quantity and price are required for each product' });
      }

      const subtotal = soldProduct.quantity * soldProduct.price;
      const profit = (soldProduct.price - product.costPrice) * soldProduct.quantity;

      totalProfit += profit;
      totalAmount += subtotal;

      product.stock -= soldProduct.quantity;
      await product.save();

      saleProducts.push({
        product: product._id,
        quantity: soldProduct.quantity,
        price: soldProduct.price,
        costPrice: product.costPrice,
        subtotal: subtotal,
      });
    }

    // Calculate discount
    const discount = req.body.discount || 0;
    const discountType = req.body.discountType || 'amount';
    let discountValue = 0;

    if (discountType === 'percentage') {
      discountValue = (totalAmount * discount) / 100;
    } else if (discountType === 'amount') {
      discountValue = discount;
    }

    console.log('Total Amount Before Discount:', totalAmount);
    console.log('Discount Value:', discountValue);

    const finalAmount = totalAmount - discountValue;

    if (finalAmount < 0) {
      return res.status(400).json({ message: 'Discount cannot result in a negative total amount.' });
    }

    console.log('Final Amount After Discount:', finalAmount);

    // Create and save the sale
    const newSale = new Sale({
      customer: req.body.customer,
      products: saleProducts,
      totalAmount: finalAmount,
      profit: totalProfit - discountValue,
      discount: discountValue,
      discountType: discountType,
    });

    const savedSale = await newSale.save();
    res.json(savedSale);
  } catch (error) {
    console.error('Error in Backend:', error);
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};



exports.getSales = async (req, res) => {
  try {
    const sales = await Sale.find()
      .populate('customer', 'name')  // Populate customer name only
      .populate('products.product', 'name profit');  // Populate product name only
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// Update a sale by ID
exports.updateSale = async (req, res) => {
  try {
    const updatedSale = await Sale.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedSale);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// Delete a sale by ID
exports.deleteSale = async (req, res) => {
  try {
    await Sale.findByIdAndDelete(req.params.id);
    res.json({ message: 'Sale deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
// Get a sale by ID
exports.getSaleById = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate('customer', 'name price')  // Populate customer name only
      .populate('products.product', 'name price costPrice productId');  // Populate product name only

    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }

    res.json(sale);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
