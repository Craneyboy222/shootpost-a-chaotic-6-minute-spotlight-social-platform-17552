import { Request, Response, NextFunction } from 'express';
import { ObjectId } from 'mongodb';
import { getDb } from '../utils/db';
import { logger } from '../utils/logger';
import { validatePost, validateUserAction } from '../utils/validators';
import { ApiError } from '../utils/ApiError';

// Product management service
export class ProductService {
  private db = getDb();

  // Retrieve current spotlight post
  public async getSpotlight(req: Request, res: Response, next: NextFunction) {
    try {
      const spotlightPost = await this.db.collection('Posts').findOne({}, { sort: { createdAt: -1 } });
      if (!spotlightPost) {
        throw new ApiError(404, 'No spotlight post found');
      }
      res.json(spotlightPost);
    } catch (error) {
      logger.error('Failed to retrieve spotlight post', error);
      next(error);
    }
  }

  // Create a new post
  public async createPost(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = validatePost(req.body);
      if (error) {
        throw new ApiError(400, error.details[0].message);
      }

      const post = {
        ...req.body,
        userId: new ObjectId(req.body.userId),
        createdAt: new Date(),
        views: 0,
        comments: []
      };

      const result = await this.db.collection('Posts').insertOne(post);
      res.status(201).json(result.ops[0]);
    } catch (error) {
      logger.error('Failed to create post', error);
      next(error);
    }
  }

  // Retrieve a random post
  public async getRandomPost(req: Request, res: Response, next: NextFunction) {
    try {
      const count = await this.db.collection('Posts').countDocuments();
      const randomIndex = Math.floor(Math.random() * count);
      const randomPost = await this.db.collection('Posts').find().skip(randomIndex).limit(1).next();

      if (!randomPost) {
        throw new ApiError(404, 'No random post found');
      }
      res.json(randomPost);
    } catch (error) {
      logger.error('Failed to retrieve random post', error);
      next(error);
    }
  }

  // Vandalize a user's profile
  public async vandalizeProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = validateUserAction(req.body);
      if (error) {
        throw new ApiError(400, error.details[0].message);
      }

      const { id } = req.params;
      const decoration = {
        userId: new ObjectId(id),
        type: req.body.type,
        content: req.body.content,
        createdAt: new Date()
      };

      await this.db.collection('ProfileDecorations').insertOne(decoration);
      res.status(201).json(decoration);
    } catch (error) {
      logger.error('Failed to vandalize profile', error);
      next(error);
    }
  }

  // Get user's friends list
  public async getFriends(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const user = await this.db.collection('Users').findOne({ _id: new ObjectId(id) });

      if (!user) {
        throw new ApiError(404, 'User not found');
      }
      res.json(user.friendsList || []);
    } catch (error) {
      logger.error('Failed to retrieve friends list', error);
      next(error);
    }
  }

  // Add a friend
  public async addFriend(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { friendId } = req.body;

      const user = await this.db.collection('Users').findOne({ _id: new ObjectId(id) });
      if (!user) {
        throw new ApiError(404, 'User not found');
      }

      await this.db.collection('Users').updateOne(
        { _id: new ObjectId(id) },
        { $addToSet: { friendsList: new ObjectId(friendId) } }
      );

      res.status(200).json({ message: 'Friend added successfully' });
    } catch (error) {
      logger.error('Failed to add friend', error);
      next(error);
    }
  }

  // Search for posts or users
  public async search(req: Request, res: Response, next: NextFunction) {
    try {
      const { query } = req.query;
      const posts = await this.db.collection('Posts').find({ content: { $regex: query, $options: 'i' } }).toArray();
      const users = await this.db.collection('Users').find({ username: { $regex: query, $options: 'i' } }).toArray();

      res.json({ posts, users });
    } catch (error) {
      logger.error('Failed to perform search', error);
      next(error);
    }
  }

  // Retrieve user profile
  public async getUserProfile(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const user = await this.db.collection('Users').findOne({ _id: new ObjectId(id) });

      if (!user) {
        throw new ApiError(404, 'User not found');
      }
      res.json(user);
    } catch (error) {
      logger.error('Failed to retrieve user profile', error);
      next(error);
    }
  }
}

export const productService = new ProductService();
