# Instagram Clone - MERN Stack

A full-stack Instagram clone built with the MERN stack (MongoDB, Express.js, React, Node.js).

![Instagram Clone](https://via.placeholder.com/800x400/667eea/ffffff?text=Instagram+Clone)

## Features

### Backend
- **User Authentication**: Signup, login with JWT tokens, password hashing with bcrypt
- **Follow System**: Follow/unfollow users with proper relationship management
- **Posts**: Create, read, delete posts with image URL and caption
- **Likes**: Like/unlike posts
- **Comments**: Add/delete comments on posts
- **Feed**: Personalized feed from followed users

### Frontend
- **Authentication**: Login & Signup with secure token storage
- **Home Feed**: View posts from followed users
- **Create Post**: Add new posts with image URL and caption
- **Profile Page**: View user profiles with posts and stats
- **Post Detail**: Full view with interactive like/comment UI
- **Explore**: Discover all posts
- **Search**: Find users by username
- **Responsive Design**: Works on all devices

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router v6
- Axios
- React Icons
- React Toastify

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd instagram-clone
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   npm run dev
   ```

3. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm start
   ```

### Environment Variables

#### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/instagram-clone
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

#### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## API Documentation

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/signup | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users | Get all users |
| GET | /api/users/:username | Get user profile |
| PUT | /api/users/profile | Update profile |
| POST | /api/users/:id/follow | Follow user |
| POST | /api/users/:id/unfollow | Unfollow user |
| GET | /api/users/search/:query | Search users |

### Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/posts | Create post |
| GET | /api/posts | Get all posts |
| GET | /api/posts/feed | Get personalized feed |
| GET | /api/posts/:id | Get single post |
| DELETE | /api/posts/:id | Delete post |
| POST | /api/posts/:id/like | Like post |
| POST | /api/posts/:id/unlike | Unlike post |
| POST | /api/posts/:id/comments | Add comment |
| DELETE | /api/posts/:postId/comments/:commentId | Delete comment |

## Project Structure

```
instagram-clone/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── postController.js
│   │   └── userController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Comment.js
│   │   ├── Post.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── posts.js
│   │   └── users.js
│   ├── .env.example
│   ├── package.json
│   ├── README.md
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── PostCard.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── CreatePost.js
│   │   │   ├── Explore.js
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── PostDetail.js
│   │   │   ├── Profile.js
│   │   │   └── Signup.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.css
│   │   ├── App.js
│   │   └── index.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
└── README.md
```

## Screenshots

### Login Page
Clean, modern login interface with gradient background.

### Home Feed
Posts from followed users with like/comment functionality.

### Profile Page
User profile with avatar, stats, and posts grid.

### Create Post
Simple form to create new posts with image preview.

### Post Detail
Full post view with all comments and interactions.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Inspired by Instagram
- Built with ❤️ using the MERN stack
