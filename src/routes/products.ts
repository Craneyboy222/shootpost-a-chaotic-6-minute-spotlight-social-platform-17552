import express, { Request, Response, NextFunction } from 'express';
import { body, param, query, validationResult } from 'express-validator';
import { verifyToken } from '../middleware/auth';
import { getCurrentSpotlight, createPost, getRandomPost, vandalizeProfile, getUserFriends, addFriend, search } from '../controllers/productsController';
import { logRequest } from '../middleware/logger';

const router = express.Router();

// Middleware for validation errors
const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route: GET /api/posts/spotlight - Retrieve current spotlight post
router.get('/posts/spotlight', verifyToken, logRequest, async (req: Request, res: Response) => {
  try {
    const spotlightPost = await getCurrentSpotlight();
    res.status(200).json(spotlightPost);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve spotlight post' });
  }
});

// Route: POST /api/posts - Create a new post
router.post('/posts',
  verifyToken,
  logRequest,
  body('content').isString().notEmpty(),
  body('contentType').isString().notEmpty(),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const newPost = await createPost(req.user.id, req.body.content, req.body.contentType);
      res.status(201).json(newPost);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create post' });
    }
  }
);

// Route: GET /api/posts/random - Retrieve a random post
router.get('/posts/random', verifyToken, logRequest, async (req: Request, res: Response) => {
  try {
    const randomPost = await getRandomPost();
    res.status(200).json(randomPost);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve random post' });
  }
});

// Route: POST /api/users/:id/vandalize - Vandalize a user's profile
router.post('/users/:id/vandalize',
  verifyToken,
  logRequest,
  param('id').isString().notEmpty(),
  body('type').isString().notEmpty(),
  body('content').isString().notEmpty(),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      await vandalizeProfile(req.params.id, req.body.type, req.body.content);
      res.status(200).json({ message: 'Profile vandalized successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to vandalize profile' });
    }
  }
);

// Route: GET /api/users/:id/friends - Get user's friends list
router.get('/users/:id/friends', verifyToken, logRequest, param('id').isString().notEmpty(), handleValidationErrors, async (req: Request, res: Response) => {
  try {
    const friends = await getUserFriends(req.params.id);
    res.status(200).json(friends);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve friends list' });
  }
});

// Route: POST /api/users/:id/friends - Add a friend
router.post('/users/:id/friends',
  verifyToken,
  logRequest,
  param('id').isString().notEmpty(),
  body('friendId').isString().notEmpty(),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      await addFriend(req.params.id, req.body.friendId);
      res.status(200).json({ message: 'Friend added successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to add friend' });
    }
  }
);

// Route: GET /api/search - Search for posts or users
router.get('/search',
  verifyToken,
  logRequest,
  query('q').isString().notEmpty(),
  handleValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const results = await search(req.query.q as string);
      res.status(200).json(results);
    } catch (error) {
      res.status(500).json({ error: 'Search failed' });
    }
  }
);

export default router;
