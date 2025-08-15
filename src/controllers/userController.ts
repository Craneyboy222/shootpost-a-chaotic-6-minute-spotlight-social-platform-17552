import { Request, Response } from 'express';
import { User, ProfileDecoration } from '../models';
import { validationResult } from 'express-validator';
import logger from '../utils/logger';

export const getUserProfile = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    logger.error('Error retrieving user profile:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const vandalizeProfile = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { type, content } = req.body;
    const decoration = new ProfileDecoration({ userId: req.params.id, type, content });
    await decoration.save();
    res.status(201).json({ message: 'Profile vandalized successfully' });
  } catch (error) {
    logger.error('Error vandalizing profile:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getUserFriends = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user.friendsList);
  } catch (error) {
    logger.error('Error retrieving friends list:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const addFriend = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    const friendId = req.body.friendId;
    user.friendsList.push(friendId);
    await user.save();
    res.status(201).json({ message: 'Friend added successfully' });
  } catch (error) {
    logger.error('Error adding friend:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};