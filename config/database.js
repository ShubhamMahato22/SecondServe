const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log(`🍃 MongoDB Connected: ${conn.connection.host}`);

    // Create geospatial indexes for location-based queries
    await createGeospatialIndexes();
    
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Create geospatial indexes for location-based queries
const createGeospatialIndexes = async () => {
  try {
    const db = mongoose.connection.db;
    
    // Create 2dsphere index for food items location
    await db.collection('fooditems').createIndex({ location: '2dsphere' });
    
    // Create 2dsphere index for suppliers location
    await db.collection('suppliers').createIndex({ 'address.coordinates': '2dsphere' });
    
    // Create 2dsphere index for users location
    await db.collection('users').createIndex({ 'address.coordinates': '2dsphere' });
    
    console.log('🗺️ Geospatial indexes created successfully');
  } catch (error) {
    console.error('❌ Error creating geospatial indexes:', error);
  }
};

module.exports = connectDB;