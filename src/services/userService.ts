import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';
import { getDb } from '../db';
import { User } from '../types';
const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key';

/**
 * User Service Class
 */
export class UserService {
  /**
   * Register a new user
   * @param req
   * @param res
   * @param next
   */
  static async register(req: Request, res: Response, next: NextFunction) {
    try {
      const db = getDb();
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
      }

      const existingUser = await db.collection('Users').findOne({ username });
      if (existingUser) {
        return res.status(409).json({ message: 'Username already exists' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser: User = {
        username,
        password: hashedPassword,
        profileDecorations: [],
        friendsList: [],
        createdAt: new Date()
      };
      const result = await db.collection('Users').insertOne(newUser);

      res.status(201).json({ userId: result.insertedId, username });
    } catch (error) {
      next(error);
    }
  }

  /**
   * User login
   * @param req
   * @param res
   * @param next
   */
  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const db = getDb();
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
      }

      const user = await db.collection('Users').findOne({ username });
      if (!user) {
        return res.status(401).json({ message: 'Invalid username or password' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid username or password' });
      }

      const token = jwt.sign({ userId: user._id, username: user.username }, SECRET_KEY, { expiresIn: '1h' });

      res.status(200).json({ token });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get user profile
   * @param req
   * @param res
   * @param next
   */
  static async getUserProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const db = getDb();
      const userId = req.params.id;

      if (!ObjectId.isValid(userId)) {
        return res.status(400).json({ message: 'Invalid user ID' });
      }

      const user = await db.collection('Users').findOne({ _id: new ObjectId(userId) }, { projection: { password: 0 } });

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  }

  /**
   * Add a friend
   * @param req
   * @param res
   * @param next
   */
  static async addFriend(req: Request, res: Response, next: NextFunction) {
    try {
      const db = getDb();
      const userId = req.params.id;
      const { friendId } = req.body;

      if (!ObjectId.isValid(userId) || !ObjectId.isValid(friendId)) {
        return res.status(400).json({ message: 'Invalid user ID or friend ID' });
      }

      const user = await db.collection('Users').findOne({ _id: new ObjectId(userId) });
      const friend = await db.collection('Users').findOne({ _id: new ObjectId(friendId) });

      if (!user || !friend) {
        return res.status(404).json({ message: 'User or friend not found' });
      }

      if (user.friendsList.includes(friendId)) {
        return res.status(409).json({ message: 'Already friends' });
      }

      await db.collection('Users').updateOne({ _id: new ObjectId(userId) }, { $push: { friendsList: friendId } });

      res.status(200).json({ message: 'Friend added successfully' });
    } catch (error) {
      next(error);
    }
  }
}

export default UserService;