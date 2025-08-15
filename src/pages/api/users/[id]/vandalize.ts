import { NextApiRequest, NextApiResponse } from 'next';
import { vandalizeProfile } from '../../../services/userService';
import { authenticateUser } from '../../../services/authService';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { id } = req.query;
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }
    const user = await authenticateUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const { type, content } = req.body;
    if (!type || !content) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const result = await vandalizeProfile(id as string, user.id, type, content);
    return res.status(200).json(result);
  } catch (error) {
    console.error('Error vandalizing profile:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}