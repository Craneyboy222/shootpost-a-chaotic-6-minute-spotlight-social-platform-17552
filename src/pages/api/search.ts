import { NextApiRequest, NextApiResponse } from 'next';
import { searchPostsOrUsers } from '../../services/searchService';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'GET') {
      return res.status(405).json({ error: 'Method not allowed' });
    }
    const { q } = req.query;
    if (!q || typeof q !== 'string') {
      return res.status(400).json({ error: 'Invalid query' });
    }
    const results = await searchPostsOrUsers(q);
    return res.status(200).json(results);
  } catch (error) {
    console.error('Error executing search:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}