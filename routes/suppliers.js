const express = require('express');
const router = express.Router();
const { body, param, query } = require('express-validator');

const {
  getSupplierProfile,
  createSupplierProfile,
  getAllSuppliers,
  getSupplierById,
  getNearbySuppliers,
  verifySupplier,
  getSupplierStats,
  updateSupplierRating
} = require('../controllers/supplierController');

const { protect, authorize } = require('../middleware/auth');
const { validate, validateObjectId } = require('../middleware/validation');

// @route   GET /api/suppliers
// @desc    Get all suppliers (public)
// @access  Public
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
    query('businessType')
      .optional()
      .isIn(['restaurant', 'grocery', 'bakery', 'farm', 'catering', 'other'])
      .withMessage('Invalid business type'),
    query('verified')
      .optional()
      .isIn(['true', 'false'])
      .withMessage('Verified must be true or false'),
    query('search')
      .optional()
      .trim()
      .isLength({ min: 2 })
      .withMessage('Search term must be at least 2 characters')
  ],
  validate,
  getAllSuppliers
);

// @route   POST /api/suppliers/nearby
// @desc    Get nearby suppliers using geolocation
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
  getNearbySuppliers
);

// @route   GET /api/suppliers/:id
// @desc    Get supplier by ID (public)
// @access  Public
router.get('/:id',
  validateObjectId,
  getSupplierById
);

// @route   GET /api/suppliers/profile
// @desc    Get current supplier profile
// @access  Private (Supplier)
router.get('/profile',
  protect,
  authorize('supplier'),
  getSupplierProfile
);

// @route   POST /api/suppliers/profile
// @desc    Create/Update supplier profile
// @access  Private (Supplier)
router.post('/profile',
  [
    body('businessName')
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Business name must be between 2 and 100 characters'),
    body('businessType')
      .isIn(['restaurant', 'grocery', 'bakery', 'farm', 'catering', 'other'])
      .withMessage('Invalid business type'),
    body('description')
      .trim()
      .isLength({ min: 10, max: 1000 })
      .withMessage('Description must be between 10 and 1000 characters'),
    body('operatingHours')
      .optional()
      .isObject()
      .withMessage('Operating hours must be an object'),
    body('paymentMethods')
      .optional()
      .isArray()
      .withMessage('Payment methods must be an array'),
    body('certifications')
      .optional()
      .isArray()
      .withMessage('Certifications must be an array'),
    body('specialties')
      .optional()
      .isArray()
      .withMessage('Specialties must be an array')
  ],
  validate,
  protect,
  authorize('supplier'),
  createSupplierProfile
);

// @route   PATCH /api/suppliers/:id/rating
// @desc    Update supplier rating
// @access  Private
router.patch('/:id/rating',
  [
    validateObjectId,
    body('rating')
      .isInt({ min: 1, max: 5 })
      .withMessage('Rating must be between 1 and 5')
  ],
  validate,
  protect,
  updateSupplierRating
);

// @route   GET /api/suppliers/stats
// @desc    Get supplier statistics (admin only)
// @access  Private (Admin)
router.get('/stats',
  protect,
  authorize('admin'),
  getSupplierStats
);

// @route   PATCH /api/suppliers/:id/verify
// @desc    Update supplier verification status (admin only)
// @access  Private (Admin)
router.patch('/:id/verify',
  [
    validateObjectId,
    body('isVerified')
      .isBoolean()
      .withMessage('isVerified must be a boolean'),
    body('verificationNotes')
      .optional()
      .trim()
      .isLength({ min: 5, max: 500 })
      .withMessage('Verification notes must be between 5 and 500 characters')
  ],
  validate,
  protect,
  authorize('admin'),
  verifySupplier
);

module.exports = router;
