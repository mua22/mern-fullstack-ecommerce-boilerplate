const express = require('express');
const router = express.Router();
const Product = require('../../models/Product');
const Category = require('../../models/Category');
const User = require('../../models/User');
const Order = require('../../models/Order');
const bcrypt = require('bcryptjs');

router.get('/', async (req, res) => {
  try {
    const productCount = await Product.countDocuments();
    const categoryCount = await Category.countDocuments();
    const userCount = await User.countDocuments();
    const orderCount = await Order.countDocuments();

    res.render('admin/dashboard', {
      title: 'Admin Dashboard',
      productCount,
      categoryCount,
      userCount,
      orderCount
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

const MIN_PASSWORD_LENGTH = 8;

// Change password page
router.get('/change-password', (req, res) => {
  res.render('admin/change-password', {
    title: 'Change Password',
    minLength: MIN_PASSWORD_LENGTH
  });
});

// Change password handler
router.post('/change-password', async (req, res) => {
  const { currentPassword, newPassword, confirmPassword } = req.body;

  try {
    if (!currentPassword || !newPassword || !confirmPassword) {
      req.flash('error', 'All fields are required.');
      return res.redirect('/admin/change-password');
    }
    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      req.flash('error', `New password must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
      return res.redirect('/admin/change-password');
    }
    if (newPassword !== confirmPassword) {
      req.flash('error', 'New password and confirmation do not match.');
      return res.redirect('/admin/change-password');
    }

    const user = await User.findById(req.session.user._id);
    if (!user) {
      req.flash('error', 'User account not found. Please log in again.');
      return res.redirect('/auth/login');
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      req.flash('error', 'Current password is incorrect.');
      return res.redirect('/admin/change-password');
    }
    if (await bcrypt.compare(newPassword, user.password)) {
      req.flash('error', 'New password must be different from the current password.');
      return res.redirect('/admin/change-password');
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    req.flash('success', 'Your password has been changed.');
    res.redirect('/admin/change-password');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
