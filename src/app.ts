import express, { Express } from 'express';
import routes from './routes/index.js';
import { errorConverter, errorHandler } from './modules/errors/error.js';

const app: Express = express();

// parse json request body
app.use(express.json());

// parse urlencoded request body
app.use(express.urlencoded({ extended: true }));

// routes
app.use('/api', routes);

// convert error to ApiError, if needed
app.use(errorConverter);

// handle error
app.use(errorHandler);

export default app;
