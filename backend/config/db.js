const mongoose = require('mongoose');

const dbStatus = {
  connected: false,
  usingFallback: false,
  connectionURI: null
};

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/zen-notes';
  dbStatus.connectionURI = uri.replace(/\/\/.*@/, '//<credentials>@'); // Sanitize credentials for logging
  
  try {
    mongoose.set('strictQuery', true);
    
    // Set a connection timeout so it doesn't hang forever if there's no internet
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    
    dbStatus.connected = true;
    dbStatus.usingFallback = false;
    console.log(`=========================================`);
    console.log(`🍃 MongoDB Atlas connected successfully!`);
    console.log(`=========================================`);
  } catch (error) {
    dbStatus.connected = false;
    dbStatus.usingFallback = true;
    console.log(`=========================================`);
    console.log(`⚠️  Warning: MongoDB connection failed!`);
    console.log(`📝 Error: ${error.message}`);
    console.log(`⚙️  Switched to local JSON database fallback.`);
    console.log(`=========================================`);
  }
};

module.exports = { connectDB, dbStatus };
