import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';

dotenv.config();

// Use Google DNS
dns.setServers(['8.8.8.8', '8.8.4.4']);

const uri = process.env.MONGO_URI;

mongoose.connect(uri, { 
  serverSelectionTimeoutMS: 10000
})
.then(() => {
  console.log('✓ MongoDB Atlas connected successfully!');
  process.exit(0);
})
.catch(err => {
  console.error('✗ Connection failed:', err.message);
  process.exit(1);
});
