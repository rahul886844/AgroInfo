const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET all
router.get('/', async (req, res) => {
  const items = await Product.find().sort({createdAt:-1});
  res.json(items);
});

// POST create
router.post('/', async (req, res) => {
  const doc = new Product(req.body);
  await doc.save();
  res.status(201).json(doc);
});

module.exports = router;
