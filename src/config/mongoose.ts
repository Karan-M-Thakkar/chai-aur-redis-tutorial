import mongoose from 'mongoose';
import config from './config.js';

const connectMongoose = async (): Promise<void> => {
  mongoose.connection.on('error', (error) => {
    console.error('MongoDB connection error', error);
  });
  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected');
  });
  mongoose.connection.on('connected', () => {
    console.log('MongoDB connected');
  });

  await mongoose.connect(config.mongoose.url);
};

export default connectMongoose;
