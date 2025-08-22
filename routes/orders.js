const express = require('express');
const router = express.Router();
const { body, param, query } = require('express-validator');

const {
  createOrder,
  getUserOrders,
  getSupplierOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  getOrderStats
} = require('../controllers/orderController');

const { protect, authorize } = require('../middleware/auth');
const { validate, validateObjectId } = require('../middleware/validation');

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
router.post('/',
  [
    body('foodItems')
      .isArray({ min: 1 })
      .withMessage('At least one food item is required'),
    body('foodItems.*.foodItemId')
      .isMongoId()
      .withMessage('Invalid food item ID'),
    body('foodItems.*.quantity')
      .isInt({ min: 1 })
      .withMessage('Quantity must be at least 1'),
    body('deliveryAddress.street')
      .optional()
      .trim()
      .isLength({ min: 5, max: 100 })
      .withMessage('Street address must be between 5 and 100 characters'),
    body('deliveryAddress.city')
      .optional()
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('City must be between 2 and 50 characters'),
    body('deliveryAddress.state')
      .optional()
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('State must be between 2 and 50 characters'),
    body('deliveryAddress.zipCode')
      .optional()
      .matches(/^\d{5}(-\d{4})?$/)
      .withMessage('Please provide a valid ZIP code'),
    body('deliveryAddress.coordinates.latitude')
      .optional()
      .isFloat({ min: -90, max: 90 })
      .withMessage('Latitude must be between -90 and 90'),
    body('deliveryAddress.coordinates.longitude')
      .optional()
      .isFloat({ min: -180, max: 180 })
      .withMessage('Longitude must be between -180 and 180'),
    body('specialInstructions')
      .optional()
      .trim()
      .isLength({ max: 500 })
      .withMessage('Special instructions must be less than 500 characters')
  ],
  validate,
  protect,
  createOrder
);

// @route   GET /api/orders
// @desc    Get user orders
// @access  Private
router.get('/',
  [
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Page must be a positive integer'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('Limit must be between 1 and 100'),
    query('status')
      .optional()
      .isIn(['pending', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled'])
      .withMessage('Invalid order status')
  ],
  validate,
  protect,
  getUserOrders
);

// @route   GET /api/orders/supplier
// @desc    Get supplier orders
// @access  Private (Supplier)
router.get('/supplier',
  [
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Page must be a positive integer'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('Limit must be between 1 and 100'),
    query('status')
      .optional()
      .isIn(['pending', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled'])
      .withMessage('Invalid order status')
  ],
  validate,
  protect,
  authorize('supplier'),
  getSupplierOrders
);

// @route   GET /api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id',
  validateObjectId,
  protect,
  getOrderById
);

// @route   PATCH /api/orders/:id/status
// @desc    Update order status
// @access  Private
router.patch('/:id/status',
  [
    validateObjectId,
    body('status')
      .isIn(['pending', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled'])
      .withMessage('Invalid order status'),
    body('notes')
      .optional()
      .trim()
      .isLength({ max: 500 })
      .withMessage('Notes must be less than 500 characters')
  ],
  validate,
  protect,
  updateOrderStatus
);

// @route   PATCH /api/orders/:id/cancel
// @desc    Cancel order
// @access  Private
router.patch('/:id/cancel',
  [
    validateObjectId,
    body('reason')
      .trim()
      .isLength({ min: 5, max: 200 })
      .withMessage('Cancellation reason must be between 5 and 200 characters')
  ],
  validate,
  protect,
  cancelOrder
);

// @route   GET /api/orders/stats
// @desc    Get order statistics
// @access  Private
router.get('/stats',
  protect,
  getOrderStats
);

module.exports = router;
