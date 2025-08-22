const express = require('express');
const router = express.Router();
const { body, param, query } = require('express-validator');

const {
  getNearbyFoodItems,
  createFoodItem,
  reserveFoodItem,
  getFoodItems
} = require('../controllers/foodItemController');

const { protect, authorize, optionalAuth } = require('../middleware/auth');
const { validate } = require('../middleware/validation');

// @route   GET /api/food-items
// @desc    Get all food items with filtering
// @access  Public
router.get('/', 
  [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
    query('foodType').optional().isIn(['fresh', 'packaged', 'produce', 'dairy', 'bakery', 'other'])
  ],
  validate,
  optionalAuth,
  getFoodItems
);

// @route   POST /api/food-items/nearby
// @desc    Get nearby food items using geolocation
// @access  Public
router.post('/nearby',
  [
    body('latitude')
      .isFloat({ min: -90, max: 90 })
      .withMessage('Latitude must be between -90 and 90'),
    body('longitude')
      .isFloat({ min: -180, max: 180 })
      .withMessage('Longitude must be between -180 and 180'),
    body('maxDistance')
      .optional()
      .isInt({ min: 100, max: 50000 })
      .withMessage('Max distance must be between 100m and 50km')
  ],
  validate,
  optionalAuth,
  getNearbyFoodItems
);

// @route   POST /api/food-items
// @desc    Create new food item
// @access  Private (Suppliers only)
router.post('/',
  [
    body('name').trim().isLength({ min: 3, max: 100 }).withMessage('Name must be 3-100 characters'),
    body('description').trim().isLength({ min: 10, max: 500 }).withMessage('Description must be 10-500 characters'),
    body('foodType').isIn(['fresh', 'packaged', 'produce', 'dairy', 'bakery', 'other']),
    body('category').isIn(['meals', 'snacks', 'beverages', 'groceries', 'desserts']),
    body('quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
    body('expirationDate').isISO8601().custom(value => {
      if (new Date(value) <= new Date()) {
        throw new Error('Expiration date must be in the future');
      }
      return true;
    }),
    body('location.coordinates').isArray({ min: 2, max: 2 }).withMessage('Coordinates must be [longitude, latitude]')
  ],
  validate,
  protect,
  authorize('supplier'),
  createFoodItem
);

// @route   PATCH /api/food-items/:id/reserve
// @desc    Reserve a food item
// @access  Private
router.patch('/:id/reserve',
  [
    param('id').isMongoId().withMessage('Invalid food item ID')
  ],
  validate,
  protect,
  reserveFoodItem
);

module.exports = router;