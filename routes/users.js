const express = require('express');
const router = express.Router();
const { body, param, query } = require('express-validator');

const {
  getProfile,
  updateProfile,
  changePassword,
  getUserById,
  getAllUsers,
  updateUserStatus,
  deleteUser,
  getUserStats
} = require('../controllers/userController');

const { protect, authorize } = require('../middleware/auth');
const { validate, validateObjectId } = require('../middleware/validation');

// @route   GET /api/users/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', protect, getProfile);

// @route   PUT /api/users/profile
// @desc    Update current user profile
// @access  Private
router.put('/profile',
  [
    body('name')
      .optional()
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('Name must be between 2 and 50 characters'),
    body('phone')
      .optional()
      .matches(/^\+?[\d\s\-\(\)]+$/)
      .withMessage('Please provide a valid phone number'),
    body('organization')
      .optional()
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Organization name must be between 2 and 100 characters'),
    body('address.street')
      .optional()
      .trim()
      .isLength({ min: 5, max: 100 })
      .withMessage('Street address must be between 5 and 100 characters'),
    body('address.city')
      .optional()
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('City must be between 2 and 50 characters'),
    body('address.state')
      .optional()
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('State must be between 2 and 50 characters'),
    body('address.zipCode')
      .optional()
      .matches(/^\d{5}(-\d{4})?$/)
      .withMessage('Please provide a valid ZIP code'),
    body('address.coordinates.latitude')
      .optional()
      .isFloat({ min: -90, max: 90 })
      .withMessage('Latitude must be between -90 and 90'),
    body('address.coordinates.longitude')
      .optional()
      .isFloat({ min: -180, max: 180 })
      .withMessage('Longitude must be between -180 and 180')
  ],
  validate,
  protect,
  updateProfile
);

// @route   PUT /api/users/change-password
// @desc    Change current user password
// @access  Private
router.put('/change-password',
  [
    body('currentPassword')
      .notEmpty()
      .withMessage('Current password is required'),
    body('newPassword')
      .isLength({ min: 8 })
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
      .withMessage('New password must be at least 8 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character')
  ],
  validate,
  protect,
  changePassword
);

// @route   GET /api/users
// @desc    Get all users (admin only)
// @access  Private/Admin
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
    query('userType')
      .optional()
      .isIn(['consumer', 'supplier', 'admin'])
      .withMessage('Invalid user type'),
    query('search')
      .optional()
      .trim()
      .isLength({ min: 2 })
      .withMessage('Search term must be at least 2 characters')
  ],
  validate,
  protect,
  authorize('admin'),
  getAllUsers
);

// @route   GET /api/users/stats
// @desc    Get user statistics (admin only)
// @access  Private/Admin
router.get('/stats',
  protect,
  authorize('admin'),
  getUserStats
);

// @route   GET /api/users/:id
// @desc    Get user by ID (admin only)
// @access  Private/Admin
router.get('/:id',
  validateObjectId,
  protect,
  authorize('admin'),
  getUserById
);

// @route   PATCH /api/users/:id/status
// @desc    Update user status (admin only)
// @access  Private/Admin
router.patch('/:id/status',
  [
    validateObjectId,
    body('isActive')
      .optional()
      .isBoolean()
      .withMessage('isActive must be a boolean'),
    body('verificationStatus')
      .optional()
      .isIn(['pending', 'verified', 'rejected'])
      .withMessage('Invalid verification status')
  ],
  validate,
  protect,
  authorize('admin'),
  updateUserStatus
);

// @route   DELETE /api/users/:id
// @desc    Delete user (admin only)
// @access  Private/Admin
router.delete('/:id',
  validateObjectId,
  protect,
  authorize('admin'),
  deleteUser
);

module.exports = router;
