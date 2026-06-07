import { Request, Response } from 'express';
import httpStatus from 'http-status';
import {
  getConfigurationById,
  updateConfigurationById,
  addConfiguration,
} from './configuration.service.js';
import mongoose from 'mongoose';

export const getConfiguration = async (req: Request, res: Response) => {
  const { id } = req.query;

  if (typeof id === 'string') {
    const config = await getConfigurationById(new mongoose.Types.ObjectId(id));
    return res.json(config);
  }
};

export const createConfiguration = async (req: Request, res: Response) => {
  const { name, value } = req.body;
  const config = await addConfiguration(name, value);
  return res.status(httpStatus.CREATED).json(config);
};

export const updateConfiguration = async (req: Request, res: Response) => {
  const { id, value } = req.body;

  if (typeof id === 'string') {
    const config = await updateConfigurationById(
      new mongoose.Types.ObjectId(id),
      value,
    );
    return res.json(config);
  }
};
