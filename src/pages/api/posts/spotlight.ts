import { NextApiRequest, NextApiResponse } from 'next';
import { getSpotlightPost } from '../../services/postService';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'GET') {
      return res.status(405).json({ error: 'Method not allowed' });
    }
    const post = await getSpotlightPost();
    return res.status(200).json(post);
  } catch (error) {
    console.error('Error retrieving spotlight post:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}