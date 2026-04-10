import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/task-manager';

    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    console.log('Running in offline mode - using mock data');
    console.log('To fix: Set up MongoDB locally or use MongoDB Atlas');
    // Don't exit - let the server run with mock data
    return null;
  }
};

export default connectDB;
