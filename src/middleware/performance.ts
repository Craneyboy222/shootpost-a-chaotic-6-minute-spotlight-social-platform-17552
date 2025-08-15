import express from 'express';
import compression from 'compression';
import { cacheMiddleware } from '../services/cache';

const app = express();

// Use compression middleware for response compression
app.use(compression());

// Use cache middleware for caching API responses
app.use(cacheMiddleware);

// Add more performance middlewares as needed

export default app;