const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');
const apiAuth = require('../../middlewares/apiAuth');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Multer Config
const storage = multer.diskStorage({
  destination: './public/uploads/products',
  filename: function(req, file, cb) {
    cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// @route   GET api/products
// @desc    Get all products (add ?featured=true for featured products only)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const filter = req.query.featured === 'true' ? { featured: true } : {};
    const products = await Product.find(filter).populate('category', 'name');
    res.json(products);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/products
// @desc    Create a product
// @access  Private/Admin
router.post('/', apiAuth, upload.single('image'), async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    const featured = req.body.featured === 'true' || req.body.featured === true;
    const image = req.file ? `/uploads/products/${req.file.filename}` : '/uploads/products/default.jpg';
    
    const newProduct = new Product({
      name,
      description,
      price,
      category,
      featured,
      image
    });

    const product = await newProduct.save();
    res.json(product);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/products/:id
// @desc    Update a product (name, description, price, category, featured, image)
// @access  Private/Admin
router.put('/:id', apiAuth, upload.single('image'), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Product not found' });

    const { name, description, price, category, featured } = req.body;
    if (name !== undefined) product.name = name;
    if (description !== undefined) product.description = description;
    if (price !== undefined) product.price = price;
    if (category !== undefined) product.category = category;
    if (featured !== undefined) product.featured = featured === 'true' || featured === true;
    if (req.file) product.image = `/uploads/products/${req.file.filename}`;

    await product.save();
    res.json(product);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/products/:id
// @desc    Delete a product
// @access  Private/Admin
router.delete('/:id', apiAuth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ msg: 'Product not found' });

    await product.deleteOne();
    res.json({ msg: 'Product removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
