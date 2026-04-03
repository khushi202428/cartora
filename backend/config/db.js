const mongoose = require('mongoose');

// Ye function database se connect karne ke liye hai
const connectDB = async () => {
  try {
    // Hamare computer ka local address jahan MongoDB chal raha hai
    const conn = await mongoose.connect('mongodb://127.0.0.1:27017/cartora');
    
    console.log(`Zindabad! MongoDB Local Connect ho gaya: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Galti ho gayi: ${error.message}`);
    process.exit(1); // Agar error aaye toh app ko band kar do
  }
};

module.exports = connectDB;