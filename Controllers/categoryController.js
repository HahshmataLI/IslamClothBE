const Category = require('../Models/category');


// Get all categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    const categoriesWithImageUrls = categories.map(category => {
      if (category.image && category.image.data) {
        category.imageUrl = `data:${category.image.contentType};base64,${category.image.data.toString('base64')}`;
      } else {
        category.imageUrl = null; // Ensure imageUrl is set to null if not available
      }
      return category;
    });
    res.json(categoriesWithImageUrls);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};



// Get category by ID
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.json(category);
  } catch (error) {
    console.error('Error fetching category:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Add a new category
exports.addCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const image = req.file; // Assuming you're using multer for file handling

    const newCategory = new Category({
      name,
      description,
      image: image ? {
        data: image.buffer,
        contentType: image.mimetype
      } : undefined,
    });

    const savedCategory = await newCategory.save();
    res.json(savedCategory);
  } catch (error) {
    console.error('Error adding category:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Update category by ID
exports.updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const image = req.file;

    const updatedData = {
      name,
      description
    };

    if (image) {
      updatedData.image = {
        data: image.buffer,
        contentType: image.mimetype
      };
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    if (!updatedCategory) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json(updatedCategory);
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Delete category by ID
exports.deleteCategory = async (req, res) => {
  try {
    const deletedCategory = await Category.findByIdAndDelete(req.params.id);
    if (!deletedCategory) {
      return res.status(404).json({ message: 'Category not found' });
    }
    res.json({ message: 'Category deleted' });
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};
