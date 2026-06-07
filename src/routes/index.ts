import { Router } from 'express';
import healthCheckRoute from './health-check.route.js';
import configurationRoute from './configuration.route.js';

const router = Router();

router.use('/health-check', healthCheckRoute);
router.use('/configuration', configurationRoute);

export default router;
