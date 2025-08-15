import { Order } from '../models';
import { ErrorHandler, logger } from '../utils';

export class OrderService {
  async createOrder(orderData) {
    try {
      const order = new Order(orderData);
      await order.save();
      return order;
    } catch (error) {
      logger.error(`Order creation failed: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async validateOrder(orderData) {
    // Implement order validation logic (e.g., inventory check)
    return true;
  }

  async getOrderById(orderId: string) {
    try {
      const order = await Order.findById(orderId);
      if (!order) {
        throw new ErrorHandler(404, 'Order not found');
      }
      return order;
    } catch (error) {
      logger.error(`Failed to get order: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }
}