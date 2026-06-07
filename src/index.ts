import app from './app.js';
import config from './config/config.js';
import connectMongoose from './config/mongoose.js';
import connectRedis from './config/redis.js';
import { log } from 'console';

const bootstrap = async () => {
  try {
    await Promise.all([connectMongoose(), connectRedis()]);
    app.listen(config.port, () => {
      log(`Server is listening at localhost: ${config.port}`);
    });
  } catch (error) {
    console.error('Failed to bootstrap application', error);
    process.exit(1);
  }
};

void bootstrap();
