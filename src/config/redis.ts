import { Redis } from 'ioredis';
import config from './config.js';

/**
 * Global Redis client configured for production-friendly resilience.
 * Uses lazy connect so app bootstrap controls when connection starts.
 */
export const redisClient = new Redis(config.redis.url, { lazyConnect: true });

const connectRedis = async (): Promise<void> => {
  redisClient.on('error', (error) => {
    console.error('Redis connection error', error);
  });
  redisClient.on('ready', () => {
    console.log('Redis connected');
  });

  await redisClient.connect();
};

export default connectRedis;
