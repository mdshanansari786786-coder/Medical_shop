const express = require('express');
const { body, validationResult } = require('express-validator');
const path = require('path');
const fs = require('fs');
const razorpay = require('../config/razorpay');
const Order = require('../models/order');
const auth = require('../middleware/auth');
const msgModel = require('../models/message')
const router = express.Router();

const dataPath = path.join(__dirname, '../data.json'); 
// Create Razorpay order (only logged-in users)
router.post('/create-order', auth, async (req, res) => {
  const { productId, quantity } = req.body;

  try {
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    const products = data["Letest product"];
    const product = products.find(p => p.id === productId);

    if (!product) return res.status(404).json({ message: 'Product not found' });

    if (product.quantity < quantity) 
      return res.status(400).json({ message: 'Not enough stock available' });

    const amount = product.price * quantity;

    // Create Razorpay order
    const options = {
      amount: amount * 100, // in paise
      currency: "INR",
      receipt: `receipt_order_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);

    // Reduce quantity in data.json
    product.quantity -= quantity;
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

    // Save order in DB
    await Order.create({
      userId: req.user.id,
      productId,
      quantity,
      orderId: order.id,
      amount,
      currency: "INR",
      status: 'created'
    });

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Verify payment and update order status (only logged-in users)
router.post('/verify-payment', auth, async (req, res) => {
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;

  try {
    const order = await Order.findOne({ orderId: razorpay_order_id, userId: req.user.id });

    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.paymentId = razorpay_payment_id;
    order.signature = razorpay_signature;
    order.status = 'paid';

    await order.save();

    res.json({ success: true, message: 'Payment verified and saved!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Payment verification failed' });
  }
});


router.get('/product', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/product.html'));
});


router.get('/category', (req, res) => {
    res.render('category.html')
})

router.get('/about', (req, res) => {
    res.render('about.html')
})

router.get('/contact', (req, res) => {
    res.render('contact.html')
})


router.post(
  '/contact',
  auth,
  [
    body('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Please enter a valid email address')
      .normalizeEmail(),
    body('username')
      .trim()
      .notEmpty().withMessage('Username is required')
      .isLength({ min: 3 }).withMessage('Username must be at least 3 characters')
      .escape(),
    body('message')
      .trim()
      .notEmpty().withMessage('Message is required')
      .isLength({ min: 10 }).withMessage('Message must be at least 10 characters')
      .escape()
  ],
  async (req, res) => {
    // 1️⃣ check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // 2️⃣ extract fields
    const { email, username, message } = req.body;

    try {
      // 3️⃣ save to DB
      const new_msg = await msgModel.create({ email, username, message });
      res.status(201).json({ success: true, message: 'Message saved', data: new_msg });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  }
);



router.get('/login', (req, res) => {
    res.render('login.html')
})

router.get('/registeration', (req, res) => {
    res.render('registeration.html')
})

router.get('/view', (req, res) => {
    res.render('/view.html')
})

router.get('/search', (req, res) => {
    res.render('search.html')
})

// Serve buy page (only logged-in users)
router.get('/buy', auth, (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/buy.html'));
});




router.get('/ayuvedic', (req, res) => {
    res.render('ayuvedic.html')
})

router.get('/baby_diapering', (req, res) => {
    res.render('baby_diapering.html')
})

router.get('/baby_essential', (req, res) => {
    res.render('baby_essential.html')
})

router.get('/baby_food', (req, res) => {
    res.render('baby_food.html')
})

router.get('/digesttive_care', (req, res) => {
    res.render('digesttive_care.html')
})

router.get('/elderly_care', (req, res) => {
    res.render('elderly_care.html')
})

router.get('/hair_care', (req, res) => {
    res.render('hair_care.html')
})

router.get('/health_devices', (req, res) => {
    res.render('health_devices.html')
})

router.get('/digesttive_care', (req, res) => {
    res.render('digesttive_care.html')
})

router.get('/health_food', (req, res) => {
    res.render('health_food.html')
})
router.get('/nutrition_essential', (req, res) => {
    res.render('nutrition_essential.html')
})

router.get('/oral_care', (req, res) => {
    res.render('oral_care.html')
})

router.get('/pain_relief', (req, res) => {
    res.render('pain_relief.html')
})

router.get('/pet_care', (req, res) => {
    res.render('pet_care.html')
})

router.get('/sexual_health', (req, res) => {
    res.render('sexual_health.html')
})

router.get('/skin_care.html', (req, res) => {
    res.render('skin_care.html')
})

router.get('/sport_nutrition', (req, res) => {
    res.render('sport_nutrition.html')
})
module.exports=router