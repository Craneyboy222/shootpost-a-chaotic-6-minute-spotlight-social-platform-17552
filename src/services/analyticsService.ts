import { Request, Response } from 'express';
import { Analytics } from '../models/Analytics';

/**
 * Analytics service to track and analyze data.
 */
export class AnalyticsService {
  /**
   * Log an analytic event.
   * @param req Express Request
   * @param res Express Response
   */
  public static async logEvent(req: Request, res: Response) {
    try {
      const { event, userId } = req.body;
      await Analytics.create({ event, userId, timestamp: new Date() });
      res.status(200).json({ message: 'Event logged successfully' });
    } catch (error) {
      console.error('Error in AnalyticsService.logEvent:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}