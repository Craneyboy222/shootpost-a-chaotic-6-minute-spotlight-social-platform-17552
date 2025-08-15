import { getUserProfile, addFriend } from '../src/user';

describe('User Unit Tests', () => {
  test('should retrieve user profile', () => {
    const userId = '12345';
    const profile = getUserProfile(userId);
    expect(profile).toHaveProperty('username');
  });

  test('should add a friend successfully', () => {
    const userId = '12345';
    const friendId = '67890';
    const result = addFriend(userId, friendId);
    expect(result).toBe(true);
  });
});