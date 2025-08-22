const FoodItem = require('../models/FoodItem');
const geolib = require('geolib');

// @desc    Get nearby food items using MongoDB geospatial queries
// @route   POST /api/food-items/nearby
// @access  Public
const getNearbyFoodItems = async (req, res) => {
  try {
    const { longitude, latitude, maxDistance = 10000, foodType, category } = req.body;

    // Build query filters
    let matchQuery = {
      status: 'available',
      expirationDate: { $gt: new Date() }
    };

    if (foodType) matchQuery.foodType = foodType;
    if (category) matchQuery.category = category;

    // MongoDB geospatial aggregation pipeline
    const foodItems = await FoodItem.aggregate([
      {
        $geoNear: {
          near: {
            type: 'Point',
            coordinates: [longitude, latitude]
          },
          distanceField: 'distance',
          maxDistance: maxDistance,
          spherical: true,
          query: matchQuery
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
      },
      {
        $addFields: {
          supplierName: '$supplier.businessName',
          supplierRating: '$supplier.rating',
          distanceKm: { $divide: ['$distance', 1000] }
        }
      },
      {
        $project: {
          supplier: 0 // Remove full supplier object to reduce payload
        }
      },
      {
        $sort: { distance: 1 }
      },
      {
        $limit: 50
      }
    ]);

    res.json({
      success: true,
      count: foodItems.length,
      data: {
        foodItems,
        searchCenter: {
          latitude,
          longitude
        },
        searchRadius: maxDistance
      }
    });

  } catch (error) {
    console.error('Geospatial query error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching nearby food items'
    });
  }
};

// @desc    Create new food item
// @route   POST /api/food-items
// @access  Private (Suppliers only)
const createFoodItem = async (req, res) => {
  try {
    const foodItemData = {
      ...req.body,
      supplierId: req.user.supplierId || req.user.id
    };

    // Validate coordinates
    if (foodItemData.location && foodItemData.location.coordinates) {
      const [lng, lat] = foodItemData.location.coordinates;
      if (lng < -180 || lng > 180 || lat < -90 || lat > 90) {
        return res.status(400).json({
          success: false,
          message: 'Invalid coordinates provided'
        });
      }
    }

    const foodItem = await FoodItem.create(foodItemData);
    
    // Populate supplier information
    await foodItem.populate('supplierId', 'businessName contactInfo.phone');

    res.status(201).json({
      success: true,
      message: 'Food item created successfully',
      data: { foodItem }
    });

  } catch (error) {
    console.error('Create food item error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating food item'
    });
  }
};

// @desc    Reserve food item
// @route   PATCH /api/food-items/:id/reserve
// @access  Private
const reserveFoodItem = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Find and update food item atomically
    const foodItem = await FoodItem.findOneAndUpdate(
      { 
        _id: id, 
        status: 'available',
        expirationDate: { $gt: new Date() }
      },
      { 
        $set: { 
          status: 'reserved',
          reservedBy: userId,
          reservedAt: new Date()
        }
      },
      { new: true }
    ).populate('supplierId', 'businessName contactInfo');

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: 'Food item not available for reservation'
      });
    }

    res.json({
      success: true,
      message: 'Food item reserved successfully',
      data: { foodItem }
    });

  } catch (error) {
    console.error('Reserve food item error:', error);
    res.status(500).json({
      success: false,
      message: 'Error reserving food item'
    });
  }
};

// @desc    Get food items with advanced filtering
// @route   GET /api/food-items
// @access  Public
const getFoodItems = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      foodType,
      category,
      status = 'available',
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build query
    let query = { status };
    if (foodType) query.foodType = foodType;
    if (category) query.category = category;

    // Only show non-expired items
    if (status === 'available') {
      query.expirationDate = { $gt: new Date() };
    }

    // Pagination
    const skip = (page - 1) * limit;
    const sort = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };

    const [foodItems, total] = await Promise.all([
      FoodItem.find(query)
        .populate('supplierId', 'businessName rating')
        .sort(sort)
        .skip(skip)
        .limit(parseInt(limit)),
      FoodItem.countDocuments(query)
    ]);

    res.json({
      success: true,
      count: foodItems.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: { foodItems }
    });

  } catch (error) {
    console.error('Get food items error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching food items'
    });
  }
};

module.exports = {
  getNearbyFoodItems,
  createFoodItem,
  reserveFoodItem,
  getFoodItems
};
