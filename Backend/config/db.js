import mongoose from 'mongoose';
import dns from 'dns';

// Use Google DNS for MongoDB Atlas connectivity
dns.setServers(['8.8.8.8', '8.8.4.4']);

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI not set');
    process.exit(1);
  }
  try {
    await mongoose.connect(uri, { 
      serverSelectionTimeoutMS: 5000
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};
