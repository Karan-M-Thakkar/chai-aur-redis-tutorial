import mongoose from 'mongoose';
import { redisClient } from '../../config/redis.js';
import { REDIS_KEYS } from '../../lib/constants.js';
import { ConfigurationValue } from './configuration.types.js';

const DEFAULT_TTL_SECONDS = 3600;

export interface CachedConfiguration {
  _id: string;
  name: string;
  value: ConfigurationValue;
}

const configurationKey = (id: string | mongoose.Types.ObjectId) =>
  `${REDIS_KEYS.CONFIGURATION}:${id.toString()}`;

export const getConfigurationFromCache = async (
  id: mongoose.Types.ObjectId,
): Promise<CachedConfiguration | null> => {
  const raw = await redisClient.get(configurationKey(id));
  if (!raw) return null;

  return JSON.parse(raw) as CachedConfiguration;
};

export const setConfigurationInCache = async (
  config: {
    _id: mongoose.Types.ObjectId | string;
    name: string;
    value: ConfigurationValue;
  },
  ttlSeconds = DEFAULT_TTL_SECONDS,
): Promise<void> => {
  const payload: CachedConfiguration = {
    _id: config._id.toString(),
    name: config.name,
    value: config.value,
  };

  await redisClient.set(
    configurationKey(config._id),
    JSON.stringify(payload),
    'EX',
    ttlSeconds,
  );
};

export const invalidateConfigurationCache = async (
  id: mongoose.Types.ObjectId,
): Promise<void> => {
  await redisClient.del(configurationKey(id));
};
