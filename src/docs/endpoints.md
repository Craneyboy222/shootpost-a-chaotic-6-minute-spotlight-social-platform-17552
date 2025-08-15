# API Endpoints Documentation

## Posts

### GET /api/posts/spotlight
- **Description**: Retrieve the current spotlight post.
- **Response**: 200 OK, returns post details.

### POST /api/posts
- **Description**: Create a new post.
- **Request Body**: JSON containing content and contentType.
- **Response**: 201 Created, returns created post details.

### GET /api/posts/random
- **Description**: Retrieve a random post.
- **Response**: 200 OK, returns post details.

## Users

### POST /api/users/{id}/vandalize
- **Description**: Vandalize a user's profile with art/stickers/banners.
- **Path Parameter**: User ID.
- **Response**: 200 OK, confirms vandalism.

### GET /api/users/{id}/friends
- **Description**: Get a user's friends list.
- **Path Parameter**: User ID.
- **Response**: 200 OK, returns friends list.

### POST /api/users/{id}/friends
- **Description**: Add a friend to the user's friends list.
- **Path Parameter**: User ID.
- **Request Body**: JSON containing friendId.
- **Response**: 200 OK, confirms friend added.

### GET /api/users/{id}
- **Description**: Retrieve a user profile.
- **Path Parameter**: User ID.
- **Response**: 200 OK, returns user details.

## Search

### GET /api/search
- **Description**: Search for posts or users.
- **Query Parameter**: Search query.
- **Response**: 200 OK, returns search results.
