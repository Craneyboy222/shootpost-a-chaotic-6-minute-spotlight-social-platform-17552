import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { Order, User } from '../models'; // Assuming these are Mongoose models
import { authenticateJWT, authorizeUser } from '../middleware/auth';
import { logger } from '../middleware/logger';

const router = express.Router();

// Middleware for validating order input
const validateOrder = [
  check('productId').isString().withMessage('Product ID must be a string'),
  check('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  check('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
];

// Get all orders for a user
router.get('/', authenticateJWT, authorizeUser, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user.id;
    const orders = await Order.find({ userId });
    res.status(200).json(orders);
  } catch (error) {
    logger.error('Error fetching orders', error);
    next(error);
  }
});

// Create a new order
router.post('/', authenticateJWT, authorizeUser, validateOrder, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const userId = req.user.id;
    const { productId, quantity, price } = req.body;
    const order = new Order({ userId, productId, quantity, price, status: 'pending', createdAt: new Date() });
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    logger.error('Error creating order', error);
    next(error);
  }
});

// Update an order
router.put('/:orderId', authenticateJWT, authorizeUser, validateOrder, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { orderId } = req.params;
    const { productId, quantity, price } = req.body;
    const order = await Order.findOneAndUpdate({ _id: orderId, userId: req.user.id }, { productId, quantity, price }, { new: true });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json(order);
  } catch (error) {
    logger.error('Error updating order', error);
    next(error);
  }
});

// Delete an order
router.delete('/:orderId', authenticateJWT, authorizeUser, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findOneAndDelete({ _id: orderId, userId: req.user.id });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.status(200).json({ message: 'Order deleted successfully' });
  } catch (error) {
    logger.error('Error deleting order', error);
    next(error);
  }
});

export default router;