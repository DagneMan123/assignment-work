const { body, param, query } = require('express-validator');

exports.validateCreatePost = [
  body('title')
    .notEmpty().withMessage('Title is required')
    .trim()
    .isLength({ min: 3, max: 200 }).withMessage('Title must be between 3 and 200 characters'),
  
  body('content')
    .notEmpty().withMessage('Content is required')
    .isLength({ min: 100 }).withMessage('Content must be at least 100 characters'),
  
  body('excerpt')
    .optional()
    .trim()
    .isLength({ max: 300 }).withMessage('Excerpt must be less than 300 characters'),
  
  body('categoryId')
    .notEmpty().withMessage('Category is required')
    .isInt().withMessage('Category must be a valid ID'),
  
  body('tags')
    .optional()
    .isArray().withMessage('Tags must be an array'),
  
  body('metaTitle')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Meta title must be less than 200 characters'),
  
  body('metaDescription')
    .optional()
    .trim()
    .isLength({ max: 300 }).withMessage('Meta description must be less than 300 characters'),
  
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived']).withMessage('Invalid status')
];

exports.validateUpdatePost = [
  param('id').isInt().withMessage('Invalid post ID'),
  
  body('title')
    .optional()
    .trim()
    .isLength({ min: 3, max: 200 }).withMessage('Title must be between 3 and 200 characters'),
  
  body('content')
    .optional()
    .isLength({ min: 100 }).withMessage('Content must be at least 100 characters'),
  
  body('excerpt')
    .optional()
    .trim()
    .isLength({ max: 300 }).withMessage('Excerpt must be less than 300 characters'),
  
  body('categoryId')
    .optional()
    .isInt().withMessage('Category must be a valid ID'),
  
  body('tags')
    .optional()
    .isArray().withMessage('Tags must be an array'),
  
  body('status')
    .optional()
    .isIn(['draft', 'published', 'archived']).withMessage('Invalid status')
];

exports.validatePostQuery = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  
  query('sortBy')
    .optional()
    .isIn(['created_at', 'updated_at', 'views', 'likes', 'title']).withMessage('Invalid sort field'),
  
  query('sortOrder')
    .optional()
    .isIn(['ASC', 'DESC']).withMessage('Invalid sort order')
];