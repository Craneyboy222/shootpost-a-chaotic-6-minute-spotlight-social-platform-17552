/* Validation rules */

import { body, param, query } from 'express-validator';

export const validateCreatePost = [
  body('content').isString().isLength({ max: 5000 }).withMessage('Content must be a string with a maximum length of 5000 characters'),
  body('contentType').isIn(['text', 'image', 'video']).withMessage('Invalid content type')
];

export const validateUserId = [
  param('id').isMongoId().withMessage('Invalid user ID')
];

export const validateSearchQuery = [
  query('q').isString().isLength({ min: 1 }).withMessage('Search query must be a non-empty string')
];
