const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  // User who wrote the review
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Food item being reviewed (optional, for food item reviews)
  foodItem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'FoodItem'
  },
  
  // Supplier being reviewed (optional, for supplier reviews)
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier'
  },
  
  // Review type
  reviewType: {
    type: String,
    enum: ['foodItem', 'supplier'],
    required: true
  },
  
  // Rating (1-5 stars)
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  
  // Review comment
  comment: {
    type: String,
    required: true,
    trim: true,
    minlength: 5,
    maxlength: 1000
  },
  
  // Review status
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'hidden'],
    default: 'pending'
  },
  
  // Moderation notes (for admins)
  moderationNotes: {
    type: String,
    trim: true,
    maxlength: 500
  },
  
  // Review helpfulness
  helpful: {
    count: {
      type: Number,
      default: 0
    },
    users: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }]
  },
  
  // Review flags (for inappropriate content)
  flags: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    reason: {
      type: String,
      enum: ['inappropriate', 'spam', 'fake', 'other'],
      required: true
    },
    description: {
      type: String,
      trim: true,
      maxlength: 200
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Review images (optional)
  images: [{
    url: {
      type: String,
      required: true
    },
    caption: {
      type: String,
      trim: true,
      maxlength: 100
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Review tags (for categorization)
  tags: [{
    type: String,
    trim: true,
    maxlength: 20
  }],
  
  // Review metadata
  metadata: {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order'
    },
    purchaseDate: Date,
    verifiedPurchase: {
      type: Boolean,
      default: false
    }
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for better query performance
reviewSchema.index({ user: 1, createdAt: -1 });
reviewSchema.index({ foodItem: 1, createdAt: -1 });
reviewSchema.index({ supplier: 1, createdAt: -1 });
reviewSchema.index({ rating: 1 });
reviewSchema.index({ status: 1 });
reviewSchema.index({ createdAt: -1 });

// Compound indexes
reviewSchema.index({ reviewType: 1, foodItem: 1 });
reviewSchema.index({ reviewType: 1, supplier: 1 });

// Virtual for review age
reviewSchema.virtual('age').get(function() {
  return Date.now() - this.createdAt.getTime();
});

// Virtual for isRecent (within 30 days)
reviewSchema.virtual('isRecent').get(function() {
  const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
  return this.createdAt.getTime() > thirtyDaysAgo;
});

// Virtual for isVerified
reviewSchema.virtual('isVerified').get(function() {
  return this.metadata.verifiedPurchase;
});

// Pre-save middleware to update updatedAt
reviewSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Pre-save middleware to validate that either foodItem or supplier is provided
reviewSchema.pre('save', function(next) {
  if (!this.foodItem && !this.supplier) {
    return next(new Error('Either foodItem or supplier must be provided'));
  }
  
  if (this.foodItem && this.supplier) {
    return next(new Error('Cannot review both foodItem and supplier in the same review'));
  }
  
  // Set reviewType based on what's being reviewed
  if (this.foodItem) {
    this.reviewType = 'foodItem';
  } else if (this.supplier) {
    this.reviewType = 'supplier';
  }
  
  next();
});

// Static method to get review statistics
reviewSchema.statics.getStats = async function(filters = {}) {
  const stats = await this.aggregate([
    { $match: filters },
    {
      $group: {
        _id: null,
        totalReviews: { $sum: 1 },
        avgRating: { $avg: '$rating' },
        ratingDistribution: {
          $push: '$rating'
        }
      }
    }
  ]);
  
  if (stats.length === 0) {
    return { totalReviews: 0, avgRating: 0, ratingDistribution: {} };
  }
  
  // Calculate rating distribution
  const ratingCounts = {};
  for (let i = 1; i <= 5; i++) {
    ratingCounts[i] = 0;
  }
  
  stats[0].ratingDistribution.forEach(rating => {
    ratingCounts[rating] = (ratingCounts[rating] || 0) + 1;
  });
  
  return {
    totalReviews: stats[0].totalReviews,
    avgRating: Math.round(stats[0].avgRating * 10) / 10,
    ratingDistribution: ratingCounts
  };
};

// Static method to get reviews by rating
reviewSchema.statics.getByRating = async function(rating, filters = {}) {
  const query = { rating, ...filters };
  return this.find(query)
    .populate('user', 'profile.name')
    .populate('foodItem', 'name')
    .populate('supplier', 'businessName')
    .sort({ createdAt: -1 });
};

// Static method to get recent reviews
reviewSchema.statics.getRecent = async function(limit = 10, filters = {}) {
  return this.find(filters)
    .populate('user', 'profile.name')
    .populate('foodItem', 'name')
    .populate('supplier', 'businessName')
    .sort({ createdAt: -1 })
    .limit(limit);
};

// Instance method to mark review as helpful
reviewSchema.methods.markHelpful = async function(userId) {
  if (!this.helpful.users.includes(userId)) {
    this.helpful.users.push(userId);
    this.helpful.count = this.helpful.users.length;
    return this.save();
  }
  return this;
};

// Instance method to unmark review as helpful
reviewSchema.methods.unmarkHelpful = async function(userId) {
  const index = this.helpful.users.indexOf(userId);
  if (index > -1) {
    this.helpful.users.splice(index, 1);
    this.helpful.count = this.helpful.users.length;
    return this.save();
  }
  return this;
};

// Instance method to flag review
reviewSchema.methods.flagReview = async function(userId, reason, description = '') {
  // Check if user has already flagged this review
  const existingFlag = this.flags.find(flag => flag.user.toString() === userId.toString());
  
  if (existingFlag) {
    return this; // User has already flagged this review
  }
  
  this.flags.push({
    user: userId,
    reason,
    description,
    createdAt: new Date()
  });
  
  return this.save();
};

// Instance method to approve review
reviewSchema.methods.approve = async function(moderatorId, notes = '') {
  this.status = 'approved';
  this.moderationNotes = notes;
  return this.save();
};

// Instance method to reject review
reviewSchema.methods.reject = async function(moderatorId, notes = '') {
  this.status = 'rejected';
  this.moderationNotes = notes;
  return this.save();
};

// Instance method to hide review
reviewSchema.methods.hide = async function(moderatorId, notes = '') {
  this.status = 'hidden';
  this.moderationNotes = notes;
  return this.save();
};

// Instance method to check if user can edit
reviewSchema.methods.canEdit = function(userId) {
  return this.user.toString() === userId.toString() && this.status === 'pending';
};

// Instance method to check if user can delete
reviewSchema.methods.canDelete = function(userId, userRole) {
  return this.user.toString() === userId.toString() || userRole === 'admin';
};

module.exports = mongoose.model('Review', reviewSchema);
