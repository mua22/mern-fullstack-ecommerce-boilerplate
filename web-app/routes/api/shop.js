// Customer-facing API (used by the mobile app's shop section).
// Mounted at /api/shop. The admin API lives in the other files in this folder.
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('config');
const User = require('../../models/User');
const Category = require('../../models/Category');
const Product = require('../../models/Product');
const Order = require('../../models/Order');
const userAuth = require('../../middlewares/userAuth');

const MIN_PASSWORD_LENGTH = 8;
const PAGE_SIZE = 10;

// Create a JWT with the same payload shape as POST /api/auth
function makeToken(user) {
  return jwt.sign(
    { user: { id: user.id, role: user.role } },
    config.get('jwtSecret'),
    { expiresIn: 36000 }
  );
}

// What we send back about a user (never the password hash)
function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}

// ---------- Accounts ----------

// @route   POST api/shop/register
// @desc    Create a customer account and log in
// @access  Public
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ msg: 'Name, email and password are required' });
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({ msg: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long` });
    }
    if (await User.findOne({ email: email.trim().toLowerCase() })) {
      return res.status(400).json({ msg: 'That email is already registered' });
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, await bcrypt.genSalt(10))
      // role is always "user" here - nobody can register as admin
    });
    res.status(201).json({ token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   POST api/shop/login
// @desc    Log in and get a token plus the user's details
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = email && (await User.findOne({ email: email.trim().toLowerCase() }));
    if (!user || !password || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ msg: 'Invalid email or password' });
    }
    res.json({ token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   GET api/shop/me
// @desc    Who am I? (also checks that a saved token still works)
// @access  Private (any logged-in user)
router.get('/me', userAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.json(publicUser(user));
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// ---------- Catalogue ----------

// @route   GET api/shop/home
// @desc    Everything the home screen needs in one call
// @access  Public
router.get('/home', async (req, res) => {
  try {
    const [categories, featured] = await Promise.all([
      Category.find().sort('name'),
      Product.find({ featured: true }).populate('category', 'name slug').sort('-createdAt').limit(8)
    ]);
    res.json({ categories, featured });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   GET api/shop/products?category=<slug>&search=<text>&page=<n>
// @desc    Product list with optional category filter, search and pagination
// @access  Public
router.get('/products', async (req, res) => {
  try {
    const filter = {};
    if (req.query.category) {
      const category = await Category.findOne({ slug: req.query.category });
      if (!category) return res.json({ products: [], page: 1, totalPages: 0, total: 0 });
      filter.category = category._id;
    }
    if (req.query.search) {
      // escape regex characters so the search text is treated as plain text
      const text = req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.name = { $regex: text, $options: 'i' };
    }

    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const total = await Product.countDocuments(filter);
    const products = await Product.find(filter)
      .populate('category', 'name slug')
      .sort('name')
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE);

    res.json({ products, page, totalPages: Math.ceil(total / PAGE_SIZE), total });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   GET api/shop/products/:id
// @desc    One product
// @access  Public
router.get('/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category', 'name slug');
    if (!product) return res.status(404).json({ msg: 'Product not found' });
    res.json(product);
  } catch (err) {
    // an id that is not a valid ObjectId also lands here
    res.status(404).json({ msg: 'Product not found' });
  }
});

// ---------- Orders ----------

// @route   POST api/shop/orders
// @desc    Place an order. Body: { items: [{ productId, quantity }], shippingInfo: { address, city, zip } }
//          Prices come from the database, never from the app.
// @access  Private (any logged-in user)
router.post('/orders', userAuth, async (req, res) => {
  try {
    const { items, shippingInfo } = req.body;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ msg: 'Your cart is empty' });
    }
    if (!shippingInfo || !shippingInfo.address || !shippingInfo.city || !shippingInfo.zip) {
      return res.status(400).json({ msg: 'Address, city and zip are required' });
    }

    let total = 0;
    const orderItems = [];
    for (const item of items) {
      const quantity = parseInt(item.quantity);
      if (!quantity || quantity < 1 || quantity > 99) {
        return res.status(400).json({ msg: 'Quantity must be between 1 and 99' });
      }
      const product = await Product.findById(item.productId).catch(() => null);
      if (!product) {
        return res.status(400).json({ msg: 'A product in your cart no longer exists' });
      }
      orderItems.push({ product: product._id, quantity, price: product.price });
      total += product.price * quantity;
    }

    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      total,
      shippingInfo: {
        address: shippingInfo.address,
        city: shippingInfo.city,
        zip: shippingInfo.zip
      }
    });
    res.status(201).json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   GET api/shop/orders
// @desc    The logged-in user's own orders, newest first
// @access  Private (any logged-in user)
router.get('/orders', userAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('items.product', 'name image')
      .sort('-createdAt');
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

module.exports = router;
