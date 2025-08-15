import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import xss from 'xss-clean';
import hpp from 'hpp';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { ValidationChain, body, validationResult } from 'express-validator';

// Rate limiting middleware to prevent DDoS attacks
export const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

// Security headers middleware
export const securityHeaders = helmet();

// CORS configuration
export const corsOptions = cors({
  origin: 'https://yourdomain.com', // Change to your frontend domain
  optionsSuccessStatus: 200
});

// Input validation and sanitization
export const validatePostCreation: ValidationChain[] = [
  body('content').isString().trim().notEmpty().withMessage('Content must be provided'),
  body('contentType').isIn(['text', 'image', 'video']).withMessage('Invalid content type')
];

export const validateInput = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// XSS protection
export const xssProtection = xss();

// HTTP Parameter Pollution protection
export const hppProtection = hpp();

// Password hashing
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  return hashedPassword;
};

// JWT authentication
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Access token missing' });

  jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid access token' });
    req.user = user;
    next();
  });
};

// Audit logging
export const auditLogger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`Security event: ${req.method} ${req.originalUrl} - User: ${req.user ? req.user.id : 'Unknown'}`);
  next();
};

// Session management
export const sessionManagement = (req: Request, res: Response, next: NextFunction) => {
  req.sessionOptions = {
    maxAge: 30 * 60 * 1000, // 30 minutes
    httpOnly: true
  };
  next();
};
