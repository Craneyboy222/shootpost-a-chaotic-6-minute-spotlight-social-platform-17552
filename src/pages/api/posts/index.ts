import { NextApiRequest, NextApiResponse } from 'next';
import { createPost } from '../../services/postService';
import { authenticateUser } from '../../services/authService';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }
    const user = await authenticateUser(req);
    if (!user) {
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const { content, contentType } = req.body;
    if (!content || !contentType) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const post = await createPost(user.id, content, contentType);
    return res.status(201).json(post);
  } catch (error) {
    console.error('Error creating post:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}