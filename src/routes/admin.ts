import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';
import { connectToDatabase } from '../db';
import { logger } from '../logger';

const router = express.Router();

// Middleware for admin authentication
const adminAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ error: 'Token missing' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden: Admins only' });
    }
    req.user = decoded;
    next();
  } catch (error) {
    logger.error('JWT verification failed', { error });
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error('Unhandled error', { error: err.message });
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validation middleware
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Admin route to delete a user
router.delete('/users/:id',
  adminAuth,
  param('id').isMongoId(),
  validateRequest,
  async (req: Request, res: Response) => {
    try {
      const { db } = await connectToDatabase();
      const result = await db.collection('Users').deleteOne({ _id: new ObjectId(req.params.id) });
      if (result.deletedCount === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
      logger.error('Failed to delete user', { error });
      res.status(500).json({ error: 'Failed to delete user' });
    }
  }
);

// Admin route to get all users
router.get('/users',
  adminAuth,
  async (req: Request, res: Response) => {
    try {
      const { db } = await connectToDatabase();
      const users = await db.collection('Users').find({}).toArray();
      res.status(200).json(users);
    } catch (error) {
      logger.error('Failed to retrieve users', { error });
      res.status(500).json({ error: 'Failed to retrieve users' });
    }
  }
);

// Admin route to get all posts
router.get('/posts',
  adminAuth,
  async (req: Request, res: Response) => {
    try {
      const { db } = await connectToDatabase();
      const posts = await db.collection('Posts').find({}).toArray();
      res.status(200).json(posts);
    } catch (error) {
      logger.error('Failed to retrieve posts', { error });
      res.status(500).json({ error: 'Failed to retrieve posts' });
    }
  }
);

// Add more admin routes as needed

// Apply error handling middleware
router.use(errorHandler);

export default router;
