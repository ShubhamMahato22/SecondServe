const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  // User who placed the order
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Supplier (optional, for direct supplier orders)
  supplier: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Supplier'
  },
  
  // Order items
  items: [{
    foodItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'FoodItem',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    total: {
      type: Number,
      required: true,
      min: 0
    }
  }],
  
  // Order total
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  
  // Order status
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled'],
    default: 'pending'
  },
  
  // Delivery information
  deliveryAddress: {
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
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  
  // Special instructions
  specialInstructions: {
    type: String,
    trim: true,
    maxlength: 500
  },
  
  // Payment information
  payment: {
    method: {
      type: String,
      enum: ['cash', 'card', 'online', 'other'],
      default: 'cash'
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending'
    },
    transactionId: String,
    paidAt: Date
  },
  
  // Delivery information
  delivery: {
    method: {
      type: String,
      enum: ['pickup', 'delivery'],
      required: true
    },
    estimatedTime: Date,
    actualTime: Date,
    driver: {
      name: String,
      phone: String,
      vehicle: String
    }
  },
  
  // Notes and communication
  notes: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  
  // Cancellation information
  cancellationReason: {
    type: String,
    trim: true,
    maxlength: 200
  },
  cancelledAt: Date,
  cancelledBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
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
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ supplier: 1, createdAt: -1 });
orderSchema.index({ status: 1 });
orderSchema.index({ 'deliveryAddress.coordinates': '2dsphere' });

// Virtual for order summary
orderSchema.virtual('itemCount').get(function() {
  return this.items.reduce((total, item) => total + item.quantity, 0);
});

// Virtual for order age
orderSchema.virtual('age').get(function() {
  return Date.now() - this.createdAt.getTime();
});

// Virtual for isDelayed
orderSchema.virtual('isDelayed').get(function() {
  if (this.delivery.estimatedTime && this.status !== 'delivered' && this.status !== 'cancelled') {
    return Date.now() > this.delivery.estimatedTime.getTime();
  }
  return false;
});

// Pre-save middleware to update total amount
orderSchema.pre('save', function(next) {
  if (this.isModified('items')) {
    this.totalAmount = this.items.reduce((total, item) => total + item.total, 0);
  }
  next();
});

// Pre-save middleware to update updatedAt
orderSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Static method to get order statistics
orderSchema.statics.getStats = async function(filters = {}) {
  const stats = await this.aggregate([
    { $match: filters },
    {
      $group: {
        _id: null,
        totalOrders: { $sum: 1 },
        totalRevenue: { $sum: '$totalAmount' },
        avgOrderValue: { $avg: '$totalAmount' }
      }
    }
  ]);
  
  return stats[0] || { totalOrders: 0, totalRevenue: 0, avgOrderValue: 0 };
};

// Static method to get orders by date range
orderSchema.statics.getByDateRange = async function(startDate, endDate, filters = {}) {
  const query = {
    createdAt: {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    },
    ...filters
  };
  
  return this.find(query).populate('user', 'profile.name profile.email');
};

// Instance method to update status
orderSchema.methods.updateStatus = async function(newStatus, notes = '') {
  this.status = newStatus;
  this.notes = notes;
  this.updatedAt = new Date();
  
  if (newStatus === 'cancelled') {
    this.cancelledAt = new Date();
  }
  
  return this.save();
};

// Instance method to add item
orderSchema.methods.addItem = async function(foodItemId, quantity, price) {
  const existingItem = this.items.find(item => item.foodItem.toString() === foodItemId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
    existingItem.total = existingItem.quantity * existingItem.price;
  } else {
    this.items.push({
      foodItem: foodItemId,
      quantity,
      price,
      total: quantity * price
    });
  }
  
  return this.save();
};

// Instance method to remove item
orderSchema.methods.removeItem = async function(foodItemId) {
  this.items = this.items.filter(item => item.foodItem.toString() !== foodItemId);
  return this.save();
};

// Instance method to calculate total
orderSchema.methods.calculateTotal = function() {
  return this.items.reduce((total, item) => total + item.total, 0);
};

// Instance method to check if order can be cancelled
orderSchema.methods.canBeCancelled = function() {
  return ['pending', 'confirmed'].includes(this.status);
};

// Instance method to check if order can be modified
orderSchema.methods.canBeModified = function() {
  return ['pending'].includes(this.status);
};

module.exports = mongoose.model('Order', orderSchema);
