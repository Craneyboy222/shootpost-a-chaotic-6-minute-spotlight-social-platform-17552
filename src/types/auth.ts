/* Authentication types */

/**
 * Represents the payload for a JWT token.
 */
export interface AuthPayload {
  userId: string;
  username: string;
}

/**
 * Represents the response after successful authentication.
 */
export interface AuthResponse {
  token: string;
  user: User;
}