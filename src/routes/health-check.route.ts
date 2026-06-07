import { Router } from 'express';
import { redisClient } from '../config/redis.js';
import mongoose from 'mongoose';

const router = Router();

router.get('/redis', async (req, res) => {
  try {
    const redisConnectionResponse = await redisClient.ping();
    return res.json({ redis: redisConnectionResponse });
  } catch {
    return res.status(500).json({ redis: 'Redis is not accessible' });
  }
});

router.get('/database', async (req, res) => {
  if (mongoose.connection.readyState === 1) {
    return res.json({
      database: `Database is accessible and connected to ${mongoose.connection.db?.databaseName}`,
    });
  }
  return res.status(500).json({ database: 'Database is not running!' });
});

export default router;
