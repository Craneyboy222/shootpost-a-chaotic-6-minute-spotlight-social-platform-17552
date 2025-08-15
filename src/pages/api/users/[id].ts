import { NextApiRequest, NextApiResponse } from 'next';
import { getUserProfile } from '../../../services/userService';
import { authenticateUser } from '../../../services/authService';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { id } = req.query;
    if (req.method !== 'GET') {
      return res.status(405).json({ error: 'Method not allowed' });
    }
    const user = await authenticateUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const profile = await getUserProfile(id as string);
    return res.status(200).json(profile);
  } catch (error) {
    console.error('Error retrieving user profile:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}