const express = require('express');
const router = express.Router();
const {
  getAllCategories,
  getCategoryBySlug,
  createCategory // ይህንን ጨምረው
} = require('../controllers/categoryController');

// ሁሉንም ለማውጣት (GET)
router.get('/', getAllCategories);

// በአንድ Slug ብቻ ለማውጣት (GET)
router.get('/:slug', getCategoryBySlug);

// አዲስ ለመጨመር (POST)
router.post('/', createCategory); // ይህንን መስመር ጨምረው

module.exports = router;