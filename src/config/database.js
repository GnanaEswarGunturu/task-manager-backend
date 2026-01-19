const mongoose = require('mongoose');

/**
 * Connect to MongoDB using Mongoose
 * This function:
 * 1. Reads MONGO_URI from .env
 * 2. Connects to MongoDB
 * 3. Handles connection errors
 * 4. Sets up event listeners
 */

const connectDB = async () => {
  try {
    // Attempt to connect to MongoDB
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error(`   Connection String: ${process.env.MONGO_URI}`);
    console.error(`   Verify your MongoDB Atlas credentials and network access`);
    
    // Don't exit - try again when needed
    console.warn(`⚠️  Continuing without database connection (will fail on API calls)`);
    return null;
  }
};

/**
 * Handle MongoDB connection events
 */
mongoose.connection.on('disconnected', () => {
  console.warn('⚠️  MongoDB Disconnected');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB Error:', err.message);
});

module.exports = connectDB;
