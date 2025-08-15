import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { ErrorLogger } from '../utils/ErrorLogger';
import { validateRequest } from '../middlewares/validateRequest';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';
const TOKEN_EXPIRATION = '1h';

interface AuthTokenPayload {
  userId: string;
  username: string;
}

export class AuthService {
  public static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      validateRequest(req, ['username', 'password']);
      const { username, password } = req.body;

      const existingUser = await User.findOne({ username });
      if (existingUser) {
        res.status(400).json({ error: 'Username already taken' });
        return;
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = new User({ username, password: hashedPassword });
      await user.save();

      res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
      ErrorLogger.log(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  public static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      validateRequest(req, ['username', 'password']);
      const { username, password } = req.body;

      const user = await User.findOne({ username });
      if (!user || !(await bcrypt.compare(password, user.password))) {
        res.status(401).json({ error: 'Invalid credentials' });
        return;
      }

      const tokenPayload: AuthTokenPayload = { userId: user.id, username: user.username };
      const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });

      res.status(200).json({ token });
    } catch (error) {
      ErrorLogger.log(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  public static authenticate(req: Request, res: Response, next: NextFunction): void {
    try {
      const authHeader = req.headers['authorization'];
      if (!authHeader) {
        res.status(401).json({ error: 'Authorization header missing' });
        return;
      }

      const token = authHeader.split(' ')[1];
      if (!token) {
        res.status(401).json({ error: 'Token missing' });
        return;
      }

      jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
          res.status(403).json({ error: 'Invalid token' });
          return;
        }

        req.user = user as AuthTokenPayload;
        next();
      });
    } catch (error) {
      ErrorLogger.log(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}
