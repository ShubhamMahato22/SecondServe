const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema({
  supplierId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  foodType: {
    type: String,
    required: true,
    enum: ['fresh', 'packaged', 'produce', 'dairy', 'bakery', 'other']
  },
  category: {
    type: String,
    required: true,
    enum: ['meals', 'snacks', 'beverages', 'groceries', 'desserts']
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  unit: {
    type: String,
    required: true,
    enum: ['servings', 'items', 'kg', 'lbs', 'liters', 'pieces']
  },
  allergens: [{
    type: String,
    enum: ['nuts', 'dairy', 'gluten', 'soy', 'eggs', 'shellfish', 'fish']
  }],
  ingredients: [String],
  nutritionalInfo: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    fiber: Number,
    sugar: Number
  },
  preparationDate: {
    type: Date,
    required: true
  },
  expirationDate: {
    type: Date,
    required: true
  },
  pickupTimes: {
    start: {
      type: Date,
      required: true
    },
    end: {
      type: Date,
      required: true
    }
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
      index: '2dsphere'
    }
  },
  images: [{
    url: String,
    publicId: String // Cloudinary public ID
  }],
  status: {
    type: String,
    enum: ['available', 'reserved', 'picked_up', 'expired', 'cancelled'],
    default: 'available'
  },
  reservedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reservedAt: Date,
  pickupInstructions: String,
  specialRequirements: String
}, {
  timestamps: true
});

// Index for geospatial queries
foodItemSchema.index({ location: '2dsphere' });

// Index for status and expiration queries
foodItemSchema.index({ status: 1, expirationDate: 1 });

// Virtual for time until expiration
foodItemSchema.virtual('timeUntilExpiration').get(function() {
  return this.expirationDate - new Date();
});

// Method to check if item is still available
foodItemSchema.methods.isAvailable = function() {
  return this.status === 'available' && this.expirationDate > new Date();
};

// Static method to find nearby food items
foodItemSchema.statics.findNearby = function(longitude, latitude, maxDistance = 10000) {
  return this.aggregate([
    {
      $geoNear: {
        near: {
          type: 'Point',
          coordinates: [longitude, latitude]
        },
        distanceField: 'distance',
        maxDistance: maxDistance,
        spherical: true,
        query: { 
          status: 'available',
          expirationDate: { $gt: new Date() }
        }
      }
    },
    {
      $lookup: {
        from: 'suppliers',
        localField: 'supplierId',
        foreignField: '_id',
        as: 'supplier'
      }
    },
    {
      $unwind: '$supplier'
    }
  ]);
};

module.exports = mongoose.model('FoodItem', foodItemSchema);