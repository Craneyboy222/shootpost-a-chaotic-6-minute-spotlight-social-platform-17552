import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';

/**
 * Admin service to manage role-based access control.
 */
export class AdminService {
  /**
   * Check if the user has admin permissions.
   * @param req Express Request
   * @param res Express Response
   * @param next Express NextFunction
   */
  public static async isAdmin(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const user = await User.findById(userId);
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: 'Forbidden' });
      }

      next();
    } catch (error) {
      console.error('Error in AdminService.isAdmin:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}