import express from 'express';
import apiRouter from './api';
const router = express.Router();

// Main API route
router.use('/api', apiRouter);

export default router;