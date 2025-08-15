import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import User from '../models/User'; // Assuming Mongoose is used for MongoDB
import authenticateToken from '../middleware/authenticateToken';

const router = express.Router();

// Middleware for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// POST /api/users/register - Register a new user
router.post('/register', [
  body('username').isString().isLength({ min: 3 }),
  body('password').isString().isLength({ min: 6 }),
], handleErrors, async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword, createdAt: new Date() });
    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/users/login - Authenticate a user
router.post('/login', [
  body('username').isString(),
  body('password').isString(),
], handleErrors, async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
    res.json({ token });
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/users/:id - Retrieve user profile
router.get('/:id', authenticateToken, async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ id: user.id, username: user.username, profileDecorations: user.profileDecorations, friendsList: user.friendsList });
  } catch (error) {
    console.error('Error retrieving user profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/users/:id/friends - Add a friend
router.post('/:id/friends', authenticateToken, [
  param('id').isMongoId(),
  body('friendId').isMongoId(),
], handleErrors, async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    const { friendId } = req.body;
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    if (!user.friendsList.includes(friendId)) {
      user.friendsList.push(friendId);
      await user.save();
    }
    res.json({ message: 'Friend added successfully' });
  } catch (error) {
    console.error('Error adding friend:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/users/:id/friends - Get user's friends list
router.get('/:id/friends', authenticateToken, [
  param('id').isMongoId(),
], handleErrors, async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ friendsList: user.friendsList });
  } catch (error) {
    console.error('Error retrieving friends list:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
