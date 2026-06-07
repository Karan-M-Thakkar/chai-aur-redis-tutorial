import { Router } from 'express';
import { configurationController } from '../modules/configuration/index.js';

const configurationRoute = Router();

configurationRoute
  .route('/')
  .get(configurationController.getConfiguration)
  .post(configurationController.createConfiguration)
  .patch(configurationController.updateConfiguration);

export default configurationRoute;
