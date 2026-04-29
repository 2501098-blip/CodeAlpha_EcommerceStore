const router  = require('express').Router();
const Order   = require('../models/Order');
const auth    = require('../middleware/auth');

// Order place karo (login zaroori hai)
router.post('/', auth, async (req, res) => {
  try {
    const { items, totalAmount } = req.body;
    const order = await Order.create({
      user: req.user.id,
      items,
      totalAmount
    });
    res.json({ message: 'Order place ho gaya!', order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Apne sare orders dekho
router.get('/myorders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('items.product');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;