const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Landing page route
router.get('/', async (req, res) => {
  try {
    // Featured products are chosen in the admin panel (Products > Edit > Featured)
    const featuredProducts = await Product.find({ featured: true })
      .populate('category')
      .sort('-createdAt')
      .limit(8);

    // "categories" is already available in every view (see middlewares/global.js)
    res.render('index', {
      title: 'Welcome to ShopDemo',
      description: 'Discover great products, handpicked for you.',
      featuredProducts
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
