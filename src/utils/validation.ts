/* Validation utilities */
import { body, param, query, validationResult } from 'express-validator';

export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

export const userValidationRules = () => [
  body('username').isString().notEmpty(),
  body('password').isLength({ min: 6 })
];

export const postValidationRules = () => [
  body('content').isString().notEmpty(),
  body('contentType').isIn(['text', 'image', 'video'])
];