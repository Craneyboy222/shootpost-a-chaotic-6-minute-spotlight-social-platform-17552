# API Reference

## Authentication
- **JWT Authentication**: All API requests must be authenticated using JWT. Include your token in the Authorization header as 'Bearer <token>'.

## Endpoints

### Posts

#### GET /api/posts/spotlight
- **Description**: Retrieve the current spotlight post.
- **Response**: JSON containing the spotlight post details.

#### POST /api/posts
- **Description**: Create a new post.
- **Request Body**: JSON with fields 'content' (string) and 'contentType' (string).
- **Response**: JSON with details of the created post.

#### GET /api/posts/random
- **Description**: Retrieve a random post.
- **Response**: JSON with a random post's details.

### Users

#### POST /api/users/{id}/vandalize
- **Description**: Vandalize the specified user's profile.
- **Path Parameters**: 'id' (string) - User ID.
- **Response**: JSON confirming vandalism.

#### GET /api/users/{id}/friends
- **Description**: Get the friends list of a user.
- **Path Parameters**: 'id' (string) - User ID.
- **Response**: JSON array of friends.

#### POST /api/users/{id}/friends
- **Description**: Add a friend to the user's friends list.
- **Path Parameters**: 'id' (string) - User ID.
- **Request Body**: JSON with 'friendId' (string).
- **Response**: JSON confirming friend addition.

#### GET /api/users/{id}
- **Description**: Retrieve the profile of the specified user.
- **Path Parameters**: 'id' (string) - User ID.
- **Response**: JSON with user profile details.

### Search

#### GET /api/search
- **Description**: Search for posts or users.
- **Query Parameters**: 'query' (string) - Search query.
- **Response**: JSON array with search results.

## Error Handling
- **400 Bad Request**: Invalid request parameters or payload.
- **401 Unauthorized**: Missing or invalid authentication token.
- **404 Not Found**: Resource not found.
- **500 Internal Server Error**: General server error.

## Logging
All API requests and responses are logged for monitoring and debugging purposes. Sensitive information is omitted from logs to maintain privacy.
