const Review = require('../models/Review');
const FoodItem = require('../models/FoodItem');
const Supplier = require('../models/Supplier');
const { asyncHandler } = require('../middleware/errorHandler');

// @desc    Create new review
// @route   POST /api/reviews
// @access  Private
const createReview = asyncHandler(async (req, res) => {
  const { foodItemId, supplierId, rating, comment, reviewType } = req.body;
  
  // Validate that either foodItemId or supplierId is provided
  if (!foodItemId && !supplierId) {
    return res.status(400).json({
      success: false,
      message: 'Either foodItemId or supplierId is required'
    });
  }
  
  // Check if user has already reviewed this item/supplier
  const existingReview = await Review.findOne({
    user: req.user._id,
    $or: [
      { foodItem: foodItemId },
      { supplier: supplierId }
    ]
  });
  
  if (existingReview) {
    return res.status(400).json({
      success: false,
      message: 'You have already reviewed this item/supplier'
    });
  }
  
  // Validate rating
  if (rating < 1 || rating > 5) {
    return res.status(400).json({
      success: false,
      message: 'Rating must be between 1 and 5'
    });
  }
  
  // Create review
  const review = new Review({
    user: req.user._id,
    foodItem: foodItemId,
    supplier: supplierId,
    rating,
    comment,
    reviewType: reviewType || (foodItemId ? 'foodItem' : 'supplier')
  });
  
  await review.save();
  
  // Update food item or supplier rating
  if (foodItemId) {
    await FoodItem.findByIdAndUpdate(foodItemId, {
      $inc: { reviewCount: 1 }
    });
    
    // Recalculate average rating
    const foodItemReviews = await Review.find({ foodItem: foodItemId });
    const avgRating = foodItemReviews.reduce((sum, r) => sum + r.rating, 0) / foodItemReviews.length;
    
    await FoodItem.findByIdAndUpdate(foodItemId, {
      rating: Math.round(avgRating * 10) / 10
    });
  }
  
  if (supplierId) {
    await Supplier.findByIdAndUpdate(supplierId, {
      $inc: { reviewCount: 1 }
    });
    
    // Recalculate average rating
    const supplierReviews = await Review.find({ supplier: supplierId });
    const avgRating = supplierReviews.reduce((sum, r) => sum + r.rating, 0) / supplierReviews.length;
    
    await Supplier.findByIdAndUpdate(supplierId, {
      rating: Math.round(avgRating * 10) / 10
    });
  }
  
  // Populate user and item/supplier details
  await review.populate('user', 'profile.name');
  if (foodItemId) await review.populate('foodItem', 'name');
  if (supplierId) await review.populate('supplier', 'businessName');
  
  res.status(201).json({
    success: true,
    message: 'Review created successfully',
    data: { review }
  });
});

// @desc    Get reviews for food item
// @route   GET /api/reviews/food-item/:id
// @access  Public
const getFoodItemReviews = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, rating } = req.query;
  
  const query = { foodItem: req.params.id };
  if (rating) query.rating = parseInt(rating);
  
  const reviews = await Review.find(query)
    .populate('user', 'profile.name')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });
  
  const total = await Review.countDocuments(query);
  
  res.json({
    success: true,
    data: {
      reviews,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalReviews: total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    }
  });
});

// @desc    Get reviews for supplier
// @route   GET /api/reviews/supplier/:id
// @access  Public
const getSupplierReviews = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, rating } = req.query;
  
  const query = { supplier: req.params.id };
  if (rating) query.rating = parseInt(rating);
  
  const reviews = await Review.find(query)
    .populate('user', 'profile.name')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });
  
  const total = await Review.countDocuments(query);
  
  res.json({
    success: true,
    data: {
      reviews,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalReviews: total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    }
  });
});

// @desc    Get user reviews
// @route   GET /api/reviews/user
// @access  Private
const getUserReviews = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  
  const reviews = await Review.find({ user: req.user._id })
    .populate('foodItem', 'name')
    .populate('supplier', 'businessName')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });
  
  const total = await Review.countDocuments({ user: req.user._id });
  
  res.json({
    success: true,
    data: {
      reviews,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalReviews: total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    }
  });
});

// @desc    Update review
// @route   PUT /api/reviews/:id
// @access  Private
const updateReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  
  const review = await Review.findById(req.params.id);
  
  if (!review) {
    return res.status(404).json({
      success: false,
      message: 'Review not found'
    });
  }
  
  // Check if user owns this review
  if (review.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied'
    });
  }
  
  // Update review
  if (rating !== undefined) review.rating = rating;
  if (comment !== undefined) review.comment = comment;
  review.updatedAt = new Date();
  
  await review.save();
  
  // Update food item or supplier rating if rating changed
  if (rating !== undefined) {
    if (review.foodItem) {
      const foodItemReviews = await Review.find({ foodItem: review.foodItem });
      const avgRating = foodItemReviews.reduce((sum, r) => sum + r.rating, 0) / foodItemReviews.length;
      
      await FoodItem.findByIdAndUpdate(review.foodItem, {
        rating: Math.round(avgRating * 10) / 10
      });
    }
    
    if (review.supplier) {
      const supplierReviews = await Review.find({ supplier: review.supplier });
      const avgRating = supplierReviews.reduce((sum, r) => sum + r.rating, 0) / supplierReviews.length;
      
      await Supplier.findByIdAndUpdate(review.supplier, {
        rating: Math.round(avgRating * 10) / 10
      });
    }
  }
  
  // Populate details
  await review.populate('user', 'profile.name');
  if (review.foodItem) await review.populate('foodItem', 'name');
  if (review.supplier) await review.populate('supplier', 'businessName');
  
  res.json({
    success: true,
    message: 'Review updated successfully',
    data: { review }
  });
});

// @desc    Delete review
// @route   DELETE /api/reviews/:id
// @access  Private
const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  
  if (!review) {
    return res.status(404).json({
      success: false,
      message: 'Review not found'
    });
  }
  
  // Check if user owns this review or is admin
  if (review.user.toString() !== req.user._id.toString() && req.user.userType !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied'
    });
  }
  
  // Update food item or supplier rating
  if (review.foodItem) {
    await FoodItem.findByIdAndUpdate(review.foodItem, {
      $inc: { reviewCount: -1 }
    });
    
    const foodItemReviews = await Review.find({ foodItem: review.foodItem });
    if (foodItemReviews.length > 0) {
      const avgRating = foodItemReviews.reduce((sum, r) => sum + r.rating, 0) / foodItemReviews.length;
      await FoodItem.findByIdAndUpdate(review.foodItem, {
        rating: Math.round(avgRating * 10) / 10
      });
    } else {
      await FoodItem.findByIdAndUpdate(review.foodItem, {
        rating: 0
      });
    }
  }
  
  if (review.supplier) {
    await Supplier.findByIdAndUpdate(review.supplier, {
      $inc: { reviewCount: -1 }
    });
    
    const supplierReviews = await Review.find({ supplier: review.supplier });
    if (supplierReviews.length > 0) {
      const avgRating = supplierReviews.reduce((sum, r) => sum + r.rating, 0) / supplierReviews.length;
      await Supplier.findByIdAndUpdate(review.supplier, {
        rating: Math.round(avgRating * 10) / 10
      });
    } else {
      await Supplier.findByIdAndUpdate(review.supplier, {
        rating: 0
      });
    }
  }
  
  await review.remove();
  
  res.json({
    success: true,
    message: 'Review deleted successfully'
  });
});

// @desc    Get review statistics
// @route   GET /api/reviews/stats
// @access  Private (Admin)
const getReviewStats = asyncHandler(async (req, res) => {
  const totalReviews = await Review.countDocuments();
  const foodItemReviews = await Review.countDocuments({ reviewType: 'foodItem' });
  const supplierReviews = await Review.countDocuments({ reviewType: 'supplier' });
  
  const ratingStats = await Review.aggregate([
    {
      $group: {
        _id: '$rating',
        count: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]);
  
  const monthlyStats = await Review.aggregate([
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' }
        },
        count: { $sum: 1 }
      }
    },
    { $sort: { '_id.year': -1, '_id.month': -1 } },
    { $limit: 12 }
  ]);
  
  res.json({
    success: true,
    data: {
      totalReviews,
      foodItemReviews,
      supplierReviews,
      ratingStats,
      monthlyStats
    }
  });
});

module.exports = {
  createReview,
  getFoodItemReviews,
  getSupplierReviews,
  getUserReviews,
  updateReview,
  deleteReview,
  getReviewStats
};
