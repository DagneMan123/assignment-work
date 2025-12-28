const express = require('express');
const router = express.Router();
const tagController = require('../controllers/tagController');

// ሁሉንም ታጎች ለማግኘት
router.get('/', tagController.getAllTags);

// በአንድ ታግ ስር ያሉ መረጃዎችን ለማግኘት
router.get('/:slug', tagController.getTagBySlug);

module.exports = router;