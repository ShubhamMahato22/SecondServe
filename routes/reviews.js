const express = require('express');
const router = express.Router();
const { body, param, query } = require('express-validator');

const {
  createReview,
  getFoodItemReviews,
  getSupplierReviews,
  getUserReviews,
  updateReview,
  deleteReview,
  getReviewStats
} = require('../controllers/reviewController');

const { protect, authorize } = require('../middleware/auth');
const { validate, validateObjectId } = require('../middleware/validation');

// @route   POST /api/reviews
// @desc    Create new review
// @access  Private
router.post('/',
  [
    body('foodItemId')
      .optional()
      .isMongoId()
      .withMessage('Invalid food item ID'),
    body('supplierId')
      .optional()
      .isMongoId()
      .withMessage('Invalid supplier ID'),
    body('rating')
      .isInt({ min: 1, max: 5 })
      .withMessage('Rating must be between 1 and 5'),
    body('comment')
      .optional()
      .trim()
      .isLength({ min: 5, max: 1000 })
      .withMessage('Comment must be between 5 and 1000 characters'),
    body('reviewType')
      .optional()
      .isIn(['foodItem', 'supplier'])
      .withMessage('Review type must be foodItem or supplier')
  ],
  validate,
  protect,
  createReview
);

// @route   GET /api/reviews/food-item/:id
// @desc    Get reviews for food item
// @access  Public
router.get('/food-item/:id',
  [
    validateObjectId,
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Page must be a positive integer'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('Limit must be between 1 and 100'),
    query('rating')
      .optional()
      .isInt({ min: 1, max: 5 })
      .withMessage('Rating must be between 1 and 5')
  ],
  validate,
  getFoodItemReviews
);

// @route   GET /api/reviews/supplier/:id
// @desc    Get reviews for supplier
// @access  Public
router.get('/supplier/:id',
  [
    validateObjectId,
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Page must be a positive integer'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('Limit must be between 1 and 100'),
    query('rating')
      .optional()
      .isInt({ min: 1, max: 5 })
      .withMessage('Rating must be between 1 and 5')
  ],
  validate,
  getSupplierReviews
);

// @route   GET /api/reviews/user
// @desc    Get user reviews
// @access  Private
router.get('/user',
  [
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Page must be a positive integer'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('Limit must be between 1 and 100')
  ],
  validate,
  protect,
  getUserReviews
);

// @route   PUT /api/reviews/:id
// @desc    Update review
// @access  Private
router.put('/:id',
  [
    validateObjectId,
    body('rating')
      .optional()
      .isInt({ min: 1, max: 5 })
      .withMessage('Rating must be between 1 and 5'),
    body('comment')
      .optional()
      .trim()
      .isLength({ min: 5, max: 1000 })
      .withMessage('Comment must be between 5 and 1000 characters')
  ],
  validate,
  protect,
  updateReview
);

// @route   DELETE /api/reviews/:id
// @desc    Delete review
// @access  Private
router.delete('/:id',
  validateObjectId,
  protect,
  deleteReview
);

// @route   GET /api/reviews/stats
// @desc    Get review statistics (admin only)
// @access  Private (Admin)
router.get('/stats',
  protect,
  authorize('admin'),
  getReviewStats
);

module.exports = router;
