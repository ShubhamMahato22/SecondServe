const Supplier = require('../models/Supplier');
const User = require('../models/User');
const { asyncHandler } = require('../middleware/errorHandler');

// @desc    Get supplier profile
// @route   GET /api/suppliers/profile
// @access  Private (Supplier)
const getSupplierProfile = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findOne({ user: req.user._id })
    .populate('user', 'profile.name profile.email profile.phone profile.organization');
  
  if (!supplier) {
    return res.status(404).json({
      success: false,
      message: 'Supplier profile not found'
    });
  }
  
  res.json({
    success: true,
    data: { supplier }
  });
});

// @desc    Create/Update supplier profile
// @route   POST /api/suppliers/profile
// @access  Private (Supplier)
const createSupplierProfile = asyncHandler(async (req, res) => {
  const {
    businessName,
    businessType,
    description,
    operatingHours,
    paymentMethods,
    certifications,
    specialties
  } = req.body;
  
  let supplier = await Supplier.findOne({ user: req.user._id });
  
  if (supplier) {
    // Update existing profile
    Object.assign(supplier, {
      businessName,
      businessType,
      description,
      operatingHours,
      paymentMethods,
      certifications,
      specialties
    });
  } else {
    // Create new profile
    supplier = new Supplier({
      user: req.user._id,
      businessName,
      businessType,
      description,
      operatingHours,
      paymentMethods,
      certifications,
      specialties
    });
  }
  
  await supplier.save();
  
  res.status(201).json({
    success: true,
    message: 'Supplier profile updated successfully',
    data: { supplier }
  });
});

// @desc    Get all suppliers (public)
// @route   GET /api/suppliers
// @access  Public
const getAllSuppliers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, businessType, search, verified } = req.query;
  
  const query = { isActive: true };
  
  if (businessType) query.businessType = businessType;
  if (verified !== undefined) query.isVerified = verified === 'true';
  if (search) {
    query.$or = [
      { businessName: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { specialties: { $in: [new RegExp(search, 'i')] } }
    ];
  }
  
  const suppliers = await Supplier.find(query)
    .populate('user', 'profile.name profile.email profile.phone profile.organization')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ rating: -1, createdAt: -1 });
  
  const total = await Supplier.countDocuments(query);
  
  res.json({
    success: true,
    data: {
      suppliers,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalSuppliers: total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    }
  });
});

// @desc    Get supplier by ID (public)
// @route   GET /api/suppliers/:id
// @access  Public
const getSupplierById = asyncHandler(async (req, res) => {
  const supplier = await Supplier.findById(req.params.id)
    .populate('user', 'profile.name profile.email profile.phone profile.organization')
    .populate('reviews');
  
  if (!supplier || !supplier.isActive) {
    return res.status(404).json({
      success: false,
      message: 'Supplier not found'
    });
  }
  
  res.json({
    success: true,
    data: { supplier }
  });
});

// @route   GET /api/suppliers/nearby
// @desc    Get nearby suppliers using geolocation
// @access  Public
const getNearbySuppliers = asyncHandler(async (req, res) => {
  const { latitude, longitude, maxDistance = 10000 } = req.body;
  
  const suppliers = await Supplier.find({
    isActive: true,
    isVerified: true,
    'location.coordinates': {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [longitude, latitude]
        },
        $maxDistance: maxDistance
      }
    }
  })
  .populate('user', 'profile.name profile.email profile.phone profile.organization')
  .limit(20);
  
  res.json({
    success: true,
    data: { suppliers }
  });
});

// @desc    Update supplier verification status (admin only)
// @route   PATCH /api/suppliers/:id/verify
// @access  Private (Admin)
const verifySupplier = asyncHandler(async (req, res) => {
  const { isVerified, verificationNotes } = req.body;
  
  const supplier = await Supplier.findById(req.params.id);
  
  if (!supplier) {
    return res.status(404).json({
      success: false,
      message: 'Supplier not found'
    });
  }
  
  supplier.isVerified = isVerified;
  if (verificationNotes) supplier.verificationNotes = verificationNotes;
  supplier.verifiedAt = isVerified ? new Date() : null;
  
  await supplier.save();
  
  // Update user verification status
  await User.findByIdAndUpdate(supplier.user, {
    verificationStatus: isVerified ? 'verified' : 'rejected'
  });
  
  res.json({
    success: true,
    message: `Supplier ${isVerified ? 'verified' : 'rejected'} successfully`,
    data: { supplier }
  });
});

// @desc    Get supplier statistics (admin only)
// @route   GET /api/suppliers/stats
// @access  Private (Admin)
const getSupplierStats = asyncHandler(async (req, res) => {
  const totalSuppliers = await Supplier.countDocuments();
  const verifiedSuppliers = await Supplier.countDocuments({ isVerified: true });
  const activeSuppliers = await Supplier.countDocuments({ isActive: true });
  
  const businessTypeStats = await Supplier.aggregate([
    {
      $group: {
        _id: '$businessType',
        count: { $sum: 1 }
      }
    }
  ]);
  
  const ratingStats = await Supplier.aggregate([
    {
      $group: {
        _id: null,
        avgRating: { $avg: '$rating' },
        totalReviews: { $sum: '$reviewCount' }
      }
    }
  ]);
  
  const monthlyStats = await Supplier.aggregate([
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
      totalSuppliers,
      verifiedSuppliers,
      activeSuppliers,
      businessTypeStats,
      ratingStats: ratingStats[0] || { avgRating: 0, totalReviews: 0 },
      monthlyStats
    }
  });
});

// @desc    Update supplier rating
// @route   PATCH /api/suppliers/:id/rating
// @access  Private
const updateSupplierRating = asyncHandler(async (req, res) => {
  const { rating } = req.body;
  
  if (rating < 1 || rating > 5) {
    return res.status(400).json({
      success: false,
      message: 'Rating must be between 1 and 5'
    });
  }
  
  const supplier = await Supplier.findById(req.params.id);
  
  if (!supplier) {
    return res.status(404).json({
      success: false,
      message: 'Supplier not found'
    });
  }
  
  // Calculate new average rating
  const totalRating = supplier.rating * supplier.reviewCount + rating;
  supplier.reviewCount += 1;
  supplier.rating = totalRating / supplier.reviewCount;
  
  await supplier.save();
  
  res.json({
    success: true,
    message: 'Rating updated successfully',
    data: { 
      newRating: supplier.rating,
      reviewCount: supplier.reviewCount
    }
  });
});

module.exports = {
  getSupplierProfile,
  createSupplierProfile,
  getAllSuppliers,
  getSupplierById,
  getNearbySuppliers,
  verifySupplier,
  getSupplierStats,
  updateSupplierRating
};
