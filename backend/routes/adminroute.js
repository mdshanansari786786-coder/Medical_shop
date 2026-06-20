const express = require('express');
const msgModel = require('../models/message')
const fs = require('fs');
const path = require('path');
const { Query } = require('mongoose');

const auth = require('../middleware/auth');
const router = express.Router();



router.get('/messages', async (req, res) => {
  try {
    const messages = await msgModel.find().sort({ createdAt: -1 });
    res.json(messages); // <-- frontend expects JSON
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});



// Correct path to JSON
const dataPath = path.join(__dirname, '..', 'data.json');
console.log("Data path:", dataPath);

// READ all products
router.get('/products', (req, res) => {
  fs.readFile(dataPath, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading file' });
    try {
      res.json(JSON.parse(data));
    } catch (parseErr) {
      res.status(500).json({ message: 'Error parsing JSON' });
    }
  });
});

// READ single product
router.get('/products/:category/:id', (req, res) => {
  const { category, id } = req.params;
  fs.readFile(dataPath, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading file' });
    const jsonData = JSON.parse(data);
    const product = jsonData[category]?.find(p => p.id === id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  });
});

// CREATE product
router.post('/add-product', (req, res) => {
  const { category, product } = req.body;
  fs.readFile(dataPath, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading file' });
    const jsonData = JSON.parse(data);
    if (!jsonData[category]) jsonData[category] = [];
    const lastProduct = jsonData[category][jsonData[category].length - 1];
    const lastId = lastProduct ? parseInt(lastProduct.id) : 0;
    product.id = (lastId + 1).toString().padStart(2, '0');
    jsonData[category].push(product);
    fs.writeFile(dataPath, JSON.stringify(jsonData, null, 2), (err) => {
      if (err) return res.status(500).json({ message: 'Error writing file' });
      res.json({ message: 'Product added successfully!' });
    });
  });
});

// UPDATE product
router.put('/update-product', (req, res) => {
  const { category, id, updatedData } = req.body;
  fs.readFile(dataPath, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading file' });
    const jsonData = JSON.parse(data);
    const index = jsonData[category]?.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ message: "Product not found" });
    jsonData[category][index] = { ...jsonData[category][index], ...updatedData };
    fs.writeFile(dataPath, JSON.stringify(jsonData, null, 2), (err) => {
      if (err) return res.status(500).json({ message: 'Error writing file' });
      res.json({ message: 'Product updated successfully!' });
    });
  });
});

// DELETE product
router.delete('/delete-product', (req, res) => {
  const { category, id } = req.body;
  fs.readFile(dataPath, 'utf8', (err, data) => {
    if (err) return res.status(500).json({ message: 'Error reading file' });
    const jsonData = JSON.parse(data);
    if (!jsonData[category]) return res.status(404).json({ message: "Category not found" });
    jsonData[category] = jsonData[category].filter(p => p.id !== id);
    fs.writeFile(dataPath, JSON.stringify(jsonData, null, 2), (err) => {
      if (err) return res.status(500).json({ message: 'Error writing file' });
      res.json({ message: 'Product deleted successfully!' });
    });
  });
});






module.exports=router