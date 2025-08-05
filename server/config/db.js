const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Configure mongoose options for better connection handling
    const options = {
      serverSelectionTimeoutMS: 30000, // Increase timeout for slower connections
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
      ssl: true,
      retryWrites: true,
      w: "majority",
      family: 4 // Force IPv4
    };

    // Try MongoDB Atlas first, fallback to local if it fails
    let mongoUri = process.env.MONGO_URI;
    
    console.log('Attempting to connect to MongoDB...');
    const conn = await mongoose.connect(mongoUri, options);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;