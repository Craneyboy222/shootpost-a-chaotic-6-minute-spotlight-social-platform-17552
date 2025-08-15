import { NextApiRequest, NextApiResponse } from 'next';
import { getUserFriends, addFriend } from '../../../services/userService';
import { authenticateUser } from '../../../services/authService';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { id } = req.query;
    const user = await authenticateUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    if (req.method === 'GET') {
      const friends = await getUserFriends(id as string);
      return res.status(200).json(friends);
    } else if (req.method === 'POST') {
      const { friendId } = req.body;
      if (!friendId) {
        return res.status(400).json({ error: 'Missing friendId' });
      }
      const result = await addFriend(id as string, friendId);
      return res.status(200).json(result);
    } else {
      return res.status(405).json({ error: 'Method not allowed' });
    }
  } catch (error) {
    console.error('Error handling friends request:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}