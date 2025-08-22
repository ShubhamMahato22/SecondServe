const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
  // User account associated with this supplier
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  
  // Business information
  businessName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  
  // Business type
  businessType: {
    type: String,
    enum: ['restaurant', 'grocery', 'bakery', 'farm', 'catering', 'other'],
    required: true
  },
  
  // Business description
  description: {
    type: String,
    required: true,
    trim: true,
    minlength: 10,
    maxlength: 1000
  },
  
  // Operating hours
  operatingHours: {
    monday: {
      open: String,
      close: String,
      closed: { type: Boolean, default: false }
    },
    tuesday: {
      open: String,
      close: String,
      closed: { type: Boolean, default: false }
    },
    wednesday: {
      open: String,
      close: String,
      closed: { type: Boolean, default: false }
    },
    thursday: {
      open: String,
      close: String,
      closed: { type: Boolean, default: false }
    },
    friday: {
      open: String,
      close: String,
      closed: { type: Boolean, default: false }
    },
    saturday: {
      open: String,
      close: String,
      closed: { type: Boolean, default: false }
    },
    sunday: {
      open: String,
      close: String,
      closed: { type: Boolean, default: false }
    }
  },
  
  // Payment methods accepted
  paymentMethods: [{
    type: String,
    enum: ['cash', 'credit_card', 'debit_card', 'online', 'mobile_payment', 'other']
  }],
  
  // Business certifications
  certifications: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    issuingAuthority: {
      type: String,
      required: true,
      trim: true
    },
    issueDate: {
      type: Date,
      required: true
    },
    expiryDate: Date,
    certificateNumber: String,
    verified: {
      type: Boolean,
      default: false
    }
  }],
  
  // Business specialties
  specialties: [{
    type: String,
    trim: true,
    maxlength: 50
  }],
  
  // Location information
  location: {
    address: {
      street: {
        type: String,
        required: true,
        trim: true
      },
      city: {
        type: String,
        required: true,
        trim: true
      },
      state: {
        type: String,
        required: true,
        trim: true
      },
      zipCode: {
        type: String,
        required: true,
        trim: true
      },
      country: {
        type: String,
        default: 'USA',
        trim: true
      }
    },
    coordinates: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true
      }
    },
    deliveryRadius: {
      type: Number,
      default: 10000, // 10km in meters
      min: 1000,
      max: 50000
    }
  },
  
  // Contact information
  contact: {
    phone: {
      type: String,
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    },
    website: {
      type: String,
      trim: true
    },
    socialMedia: {
      facebook: String,
      instagram: String,
      twitter: String,
      linkedin: String
    }
  },
  
  // Business status
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Verification status
  isVerified: {
    type: Boolean,
    default: false
  },
  
  // Verification details
  verificationDetails: {
    verifiedAt: Date,
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    verificationNotes: String,
    documentsSubmitted: [{
      type: String,
      enum: ['business_license', 'tax_id', 'insurance', 'health_certificate', 'other']
    }]
  },
  
  // Rating and reviews
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  
  // Business statistics
  stats: {
    totalOrders: {
      type: Number,
      default: 0
    },
    totalRevenue: {
      type: Number,
      default: 0
    },
    averageOrderValue: {
      type: Number,
      default: 0
    },
    customerCount: {
      type: Number,
      default: 0
    }
  },
  
  // Business features
  features: {
    delivery: {
      type: Boolean,
      default: false
    },
    pickup: {
      type: Boolean,
      default: true
    },
    catering: {
      type: Boolean,
      default: false
    },
    bulkOrders: {
      type: Boolean,
      default: false
    },
    customOrders: {
      type: Boolean,
      default: false
    }
  },
  
  // Business hours for delivery/pickup
  serviceHours: {
    delivery: {
      start: String,
      end: String
    },
    pickup: {
      start: String,
      end: String
    }
  },
  
  // Minimum order requirements
  minimumOrder: {
    amount: {
      type: Number,
      default: 0
    },
    items: {
      type: Number,
      default: 1
    }
  },
  
  // Delivery fees and policies
  delivery: {
    fee: {
      type: Number,
      default: 0
    },
    freeDeliveryThreshold: {
      type: Number,
      default: 0
    },
    estimatedTime: {
      type: Number,
      default: 30 // minutes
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
supplierSchema.index({ user: 1 });
supplierSchema.index({ businessType: 1 });
supplierSchema.index({ isActive: 1 });
supplierSchema.index({ isVerified: 1 });
supplierSchema.index({ rating: -1 });
supplierSchema.index({ 'location.coordinates': '2dsphere' });
supplierSchema.index({ createdAt: -1 });

// Compound indexes
supplierSchema.index({ businessType: 1, isActive: 1 });
supplierSchema.index({ businessType: 1, isVerified: 1 });
supplierSchema.index({ rating: -1, reviewCount: -1 });

// Virtual for business age
supplierSchema.virtual('businessAge').get(function() {
  const now = new Date();
  const created = this.createdAt;
  const diffTime = Math.abs(now - created);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual for isOpen
supplierSchema.virtual('isOpen').get(function() {
  const now = new Date();
  const dayOfWeek = now.toLocaleLowerCase().slice(0, 3);
  const todayHours = this.operatingHours[dayOfWeek];
  
  if (todayHours.closed) return false;
  
  const currentTime = now.toTimeString().slice(0, 5);
  return currentTime >= todayHours.open && currentTime <= todayHours.close;
});

// Virtual for average rating display
supplierSchema.virtual('ratingDisplay').get(function() {
  if (this.rating === 0) return 'No ratings yet';
  return `${this.rating.toFixed(1)} (${this.reviewCount} reviews)`;
});

// Pre-save middleware to update updatedAt
supplierSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Pre-save middleware to validate coordinates
supplierSchema.pre('save', function(next) {
  if (this.location.coordinates.coordinates) {
    const [lon, lat] = this.location.coordinates.coordinates;
    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return next(new Error('Invalid coordinates'));
    }
  }
  next();
});

// Static method to get suppliers by location
supplierSchema.statics.getNearby = async function(latitude, longitude, maxDistance = 10000) {
  return this.find({
    isActive: true,
    isVerified: true,
    'location.coordinates.coordinates': {
      $near: {
        $geometry: {
          type: 'Point',
          coordinates: [longitude, latitude]
        },
        $maxDistance: maxDistance
      }
    }
  }).populate('user', 'profile.name profile.email profile.phone');
};

// Static method to get suppliers by business type
supplierSchema.statics.getByType = async function(businessType, filters = {}) {
  const query = { businessType, isActive: true, ...filters };
  return this.find(query)
    .populate('user', 'profile.name profile.email profile.phone')
    .sort({ rating: -1, reviewCount: -1 });
};

// Static method to get supplier statistics
supplierSchema.statics.getStats = async function() {
  const stats = await this.aggregate([
    {
      $group: {
        _id: null,
        totalSuppliers: { $sum: 1 },
        verifiedSuppliers: { $sum: { $cond: ['$isVerified', 1, 0] } },
        activeSuppliers: { $sum: { $cond: ['$isActive', 1, 0] } },
        avgRating: { $avg: '$rating' },
        totalReviews: { $sum: '$reviewCount' }
      }
    }
  ]);
  
  return stats[0] || {
    totalSuppliers: 0,
    verifiedSuppliers: 0,
    activeSuppliers: 0,
    avgRating: 0,
    totalReviews: 0
  };
};

// Instance method to update rating
supplierSchema.methods.updateRating = async function() {
  const Review = mongoose.model('Review');
  const reviews = await Review.find({ supplier: this._id, status: 'approved' });
  
  if (reviews.length === 0) {
    this.rating = 0;
    this.reviewCount = 0;
  } else {
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    this.rating = Math.round((totalRating / reviews.length) * 10) / 10;
    this.reviewCount = reviews.length;
  }
  
  return this.save();
};

// Instance method to update business hours
supplierSchema.methods.updateBusinessHours = async function(day, hours) {
  if (this.operatingHours[day]) {
    this.operatingHours[day] = { ...this.operatingHours[day], ...hours };
    return this.save();
  }
  throw new Error(`Invalid day: ${day}`);
};

// Instance method to add certification
supplierSchema.methods.addCertification = async function(certification) {
  this.certifications.push(certification);
  return this.save();
};

// Instance method to remove certification
supplierSchema.methods.removeCertification = async function(certificationId) {
  this.certifications = this.certifications.filter(cert => cert._id.toString() !== certificationId);
  return this.save();
};

// Instance method to update delivery settings
supplierSchema.methods.updateDeliverySettings = async function(settings) {
  Object.assign(this.delivery, settings);
  return this.save();
};

// Instance method to check if supplier delivers to location
supplierSchema.methods.deliversTo = function(latitude, longitude) {
  if (!this.features.delivery) return false;
  
  const distance = this.calculateDistance(latitude, longitude);
  return distance <= this.location.deliveryRadius;
};

// Instance method to calculate distance to a location
supplierSchema.methods.calculateDistance = function(latitude, longitude) {
  const [supplierLon, supplierLat] = this.location.coordinates.coordinates;
  
  const R = 6371; // Earth's radius in kilometers
  const dLat = (latitude - supplierLat) * Math.PI / 180;
  const dLon = (longitude - supplierLon) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(supplierLat * Math.PI / 180) * Math.cos(latitude * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c; // Distance in kilometers
  
  return Math.round(distance * 1000); // Return in meters
};

module.exports = mongoose.model('Supplier', supplierSchema);
