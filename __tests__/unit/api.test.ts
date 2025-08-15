import { getSpotlightPost, createPost } from '../src/api';

describe('API Unit Tests', () => {
  test('should retrieve spotlight post', () => {
    const post = getSpotlightPost();
    expect(post).toHaveProperty('content');
  });

  test('should create a new post', () => {
    const postData = { userId: '12345', content: 'New post content', contentType: 'text' };
    const post = createPost(postData);
    expect(post).toHaveProperty('id');
  });
});