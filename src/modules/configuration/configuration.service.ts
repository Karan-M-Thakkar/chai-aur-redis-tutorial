import httpStatus from 'http-status';
import mongoose from 'mongoose';
import { ConfigurationValue } from './configuration.types.js';
import Configuration from './configuration.model.js';
import ApiError from '../errors/ApiError.js';
import {
  getConfigurationFromCache,
  invalidateConfigurationCache,
  setConfigurationInCache,
} from './configuration.cache.js';

export const getConfigurationById = async (
  configId: mongoose.Types.ObjectId,
  respondFromCache: boolean = true,
) => {
  if (!configId)
    throw new ApiError(httpStatus.BAD_REQUEST, 'Configuration Id is required');

  let config;

  if (respondFromCache) config = await getConfigurationFromCache(configId);

  if (!config) {
    config = await Configuration.findById(configId);
    if (config) {
      const cachedConfig = {
        _id: config?._id,
        name: config?.name,
        value: config?.value,
      };
      setConfigurationInCache(cachedConfig);
    }
  }

  if (!config)
    throw new ApiError(httpStatus.NOT_FOUND, 'Configuration not found');

  return config;
};

export const addConfiguration = async (
  name: string,
  value: ConfigurationValue,
) => {
  // Check if already exists (optional: decide if name is unique)
  const existingConfig = await Configuration.findOne({ name });
  if (existingConfig) {
    throw new ApiError(
      httpStatus.CONFLICT,
      'Configuration with this name already exists',
    );
  }

  const config = await Configuration.create({ name, value });
  return config;
};

export const updateConfigurationById = async (
  configId: mongoose.Types.ObjectId,
  configValue: ConfigurationValue,
) => {
  const config = await Configuration.findById(configId);
  if (!config)
    throw new ApiError(httpStatus.NOT_FOUND, 'Configuration not found');

  config.value = configValue;
  await config.save();
  await invalidateConfigurationCache(configId);
  return config;
};
