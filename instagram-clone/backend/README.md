# Instagram Clone - Backend

A RESTful API backend for an Instagram-like social media application built with Node.js, Express, and MongoDB.

## Features

- **User Authentication**: Signup, login with JWT tokens, password hashing with bcrypt
- **Follow System**: Follow/unfollow users with proper relationship management
- **Posts**: Create posts with image URL and caption
- **Likes**: Like/unlike posts
- **Comments**: Add/delete comments on posts
- **Feed**: Get personalized feed from followed users

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- express-validator for input validation

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Update the `.env` file with your MongoDB connection string and JWT secret

4. Start the server:
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile (Protected)

### Users
- `GET /api/users` - Get all users (Protected)
- `GET /api/users/:username` - Get user profile
- `PUT /api/users/profile` - Update profile (Protected)
- `GET /api/users/search/:query` - Search users (Protected)
- `POST /api/users/:id/follow` - Follow a user (Protected)
- `POST /api/users/:id/unfollow` - Unfollow a user (Protected)

### Posts
- `POST /api/posts` - Create a post (Protected)
- `GET /api/posts` - Get all posts (Protected)
- `GET /api/posts/feed` - Get personalized feed (Protected)
- `GET /api/posts/:id` - Get single post (Protected)
- `DELETE /api/posts/:id` - Delete a post (Protected)
- `POST /api/posts/:id/like` - Like a post (Protected)
- `POST /api/posts/:id/unlike` - Unlike a post (Protected)
- `POST /api/posts/:id/comments` - Add comment (Protected)
- `DELETE /api/posts/:postId/comments/:commentId` - Delete comment (Protected)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/instagram-clone |
| JWT_SECRET | Secret key for JWT | - |
| JWT_EXPIRE | Token expiration time | 7d |
| CLIENT_URL | Frontend URL for CORS | http://localhost:3000 |
