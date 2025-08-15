import { Notification } from '../models';
import { ErrorHandler, logger } from '../utils';
import WebSocket from 'ws';

export class NotificationService {
  constructor(private wsServer: WebSocket.Server) {}

  async sendNotification(userId: string, message: string) {
    try {
      const notification = new Notification({ userId, message });
      await notification.save();
      this.wsServer.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({ userId, message }));
        }
      });
      return notification;
    } catch (error) {
      logger.error(`Failed to send notification: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }

  async getNotificationsByUserId(userId: string) {
    try {
      const notifications = await Notification.find({ userId });
      return notifications;
    } catch (error) {
      logger.error(`Failed to get notifications: ${error.message}`);
      throw new ErrorHandler(500, 'Internal Server Error');
    }
  }
}