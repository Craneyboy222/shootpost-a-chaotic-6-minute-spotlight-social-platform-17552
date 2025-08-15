/* API types */

/**
 * Represents a generic API response.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

/**
 * Represents a request to vandalize a user's profile.
 */
export interface VandalizeRequest {
  userId: string;
  decoration: ProfileDecoration;
}

/**
 * Represents a request to add a friend.
 */
export interface AddFriendRequest {
  userId: string;
  friendId: string;
}