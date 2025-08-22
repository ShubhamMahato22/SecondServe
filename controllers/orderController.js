const Order = require('../models/Order');
const FoodItem = require('../models/FoodItem');
const { asyncHandler } = require('../middleware/errorHandler');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { foodItems, deliveryAddress, specialInstructions } = req.body;
  
  if (!foodItems || foodItems.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'At least one food item is required'
    });
  }
  
  // Validate food items and calculate total
  let totalAmount = 0;
  const orderItems = [];
  
  for (const item of foodItems) {
    const foodItem = await FoodItem.findById(item.foodItemId);
    
    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: `Food item ${item.foodItemId} not found`
      });
    }
    
    if (foodItem.quantity < item.quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient quantity for ${foodItem.name}`
      });
    }
    
    if (foodItem.status !== 'available') {
      return res.status(400).json({
        success: false,
        message: `${foodItem.name} is not available for ordering`
      });
    }
    
    const itemTotal = foodItem.price * item.quantity;
    totalAmount += itemTotal;
    
    orderItems.push({
      foodItem: item.foodItemId,
      quantity: item.quantity,
      price: foodItem.price,
      total: itemTotal
    });
  }
  
  // Create order
  const order = new Order({
    user: req.user._id,
    items: orderItems,
    totalAmount,
    deliveryAddress,
    specialInstructions,
    status: 'pending'
  });
  
  await order.save();
  
  // Update food item quantities
  for (const item of foodItems) {
    await FoodItem.findByIdAndUpdate(item.foodItemId, {
      $inc: { quantity: -item.quantity }
    });
  }
  
  // Populate food item details
  await order.populate('items.foodItem');
  
  res.status(201).json({
    success: true,
    message: 'Order created successfully',
    data: { order }
  });
});

// @desc    Get user orders
// @route   GET /api/orders
// @access  Private
const getUserOrders = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;
  
  const query = { user: req.user._id };
  if (status) query.status = status;
  
  const orders = await Order.find(query)
    .populate('items.foodItem')
    .populate('supplier', 'businessName')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });
  
  const total = await Order.countDocuments(query);
  
  res.json({
    success: true,
    data: {
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalOrders: total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    }
  });
});

// @route   GET /api/orders/supplier
// @desc    Get supplier orders
// @access  Private (Supplier)
const getSupplierOrders = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status } = req.query;
  
  const query = { supplier: req.user._id };
  if (status) query.status = status;
  
  const orders = await Order.find(query)
    .populate('items.foodItem')
    .populate('user', 'profile.name profile.email profile.phone')
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });
  
  const total = await Order.countDocuments(query);
  
  res.json({
    success: true,
    data: {
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalOrders: total,
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    }
  });
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate('items.foodItem')
    .populate('user', 'profile.name profile.email profile.phone')
    .populate('supplier', 'businessName');
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }
  
  // Check if user can access this order
  if (req.user.userType !== 'admin' && 
      order.user.toString() !== req.user._id.toString() &&
      order.supplier?.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied'
    });
  }
  
  res.json({
    success: true,
    data: { order }
  });
});

// @desc    Update order status
// @route   PATCH /api/orders/:id/status
// @access  Private
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, notes } = req.body;
  
  const order = await Order.findById(req.params.id);
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }
  
  // Check permissions
  if (req.user.userType === 'supplier' && order.supplier?.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied'
    });
  }
  
  if (req.user.userType === 'consumer' && order.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      success: false,
      message: 'Access denied'
    });
  }
  
  // Update status
  order.status = status;
  if (notes) order.notes = notes;
  order.updatedAt = new Date();
  
  await order.save();
  
  res.json({
    success: true,
    message: 'Order status updated successfully',
    data: { order }
  });
});

// @desc    Cancel order
// @route   PATCH /api/orders/:id/cancel
// @access  Private
const cancelOrder = asyncHandler(async (req, res) => {
  const { reason } = req.body;
  
  const order = await Order.findById(req.params.id);
  
  if (!order) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    });
  }
  
  // Check if order can be cancelled
  if (!['pending', 'confirmed'].includes(order.status)) {
    return res.status(400).json({
      success: false,
      message: 'Order cannot be cancelled in current status'
    });
  }
  
  // Check permissions
  if (order.user.toString() !== req.user._id.toString() && req.user.userType !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied'
    });
  }
  
  // Cancel order
  order.status = 'cancelled';
  order.cancellationReason = reason;
  order.cancelledAt = new Date();
  
  await order.save();
  
  // Restore food item quantities
  for (const item of order.items) {
    await FoodItem.findByIdAndUpdate(item.foodItem, {
      $inc: { quantity: item.quantity }
    });
  }
  
  res.json({
    success: true,
    message: 'Order cancelled successfully',
    data: { order }
  });
});

// @desc    Get order statistics
// @route   GET /api/orders/stats
// @access  Private
const getOrderStats = asyncHandler(async (req, res) => {
  let query = {};
  
  // Filter by user type
  if (req.user.userType === 'supplier') {
    query.supplier = req.user._id;
  } else if (req.user.userType === 'consumer') {
    query.user = req.user._id;
  }
  
  const totalOrders = await Order.countDocuments(query);
  const pendingOrders = await Order.countDocuments({ ...query, status: 'pending' });
  const completedOrders = await Order.countDocuments({ ...query, status: 'completed' });
  const cancelledOrders = await Order.countDocuments({ ...query, status: 'cancelled' });
  
  const totalRevenue = await Order.aggregate([
    { $match: { ...query, status: 'completed' } },
    { $group: { _id: null, total: { $sum: '$totalAmount' } } }
  ]);
  
  const monthlyStats = await Order.aggregate([
    { $match: query },
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' }
        },
        count: { $sum: 1 },
        revenue: { $sum: '$totalAmount' }
      }
    },
    { $sort: { '_id.year': -1, '_id.month': -1 } },
    { $limit: 12 }
  ]);
  
  res.json({
    success: true,
    data: {
      totalOrders,
      pendingOrders,
      completedOrders,
      cancelledOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      monthlyStats
    }
  });
});

module.exports = {
  createOrder,
  getUserOrders,
  getSupplierOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  getOrderStats
};
