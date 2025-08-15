/* User types */

/**
 * Represents a user in the system.
 */
export interface User {
  id: string;
  username: string;
  password: string;
  profileDecorations: ProfileDecoration[];
  friendsList: string[]; // Array of user IDs
  createdAt: Date;
}

/**
 * Represents a decoration item on a user's profile.
 */
export interface ProfileDecoration {
  id: string;
  userId: string;
  type: 'art' | 'sticker' | 'banner';
  content: string;
  createdAt: Date;
}