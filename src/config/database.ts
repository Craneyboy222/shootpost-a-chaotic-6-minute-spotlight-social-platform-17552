/* Database configuration */

import mongoose from 'mongoose';
import logger from './logger';

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/enterpriseapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  logger.info('MongoDB connected successfully');
}).catch(err => {
  logger.error('MongoDB connection error:', err);
  process.exit(1);
});

export default mongoose;
