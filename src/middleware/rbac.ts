import { Request, Response, NextFunction } from 'express';

// Define roles and permissions
const rolesPermissions = {
  admin: ['createPost', 'vandalizeProfile', 'viewFriends', 'addFriend', 'search', 'viewUserProfile'],
  user: ['createPost', 'viewFriends', 'addFriend', 'search', 'viewUserProfile'],
  guest: ['search', 'viewUserProfile']
};

// Middleware to check permissions
export const checkPermission = (action: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role; // Assume req.user is populated from authentication middleware

    if (rolesPermissions[userRole] && rolesPermissions[userRole].includes(action)) {
      next();
    } else {
      res.status(403).json({ message: 'Forbidden: You do not have permission to perform this action.' });
    }
  };
};
