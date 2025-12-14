# Instagram Clone - Frontend

A React-based frontend for the Instagram Clone application with a clean, responsive design.

## Features

- **Authentication**: Login & Signup with secure token storage
- **Home Feed**: View posts from followed users with likes and comments
- **Create Post**: Add new posts with image URL and caption
- **Profile Page**: View user profiles with posts, follower/following counts
- **Post Detail**: Full view with interactive like/comment functionality
- **Explore**: Discover all posts from the platform
- **Search**: Find users by username or name
- **Responsive Design**: Works on desktop, tablet, and mobile

## Tech Stack

- React 18
- React Router v6
- Axios for API calls
- React Icons
- React Toastify for notifications

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Update the API URL if needed

4. Start the development server:
   ```bash
   npm start
   ```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite

## Folder Structure

```
src/
├── components/     # Reusable UI components
│   ├── Navbar.js
│   └── PostCard.js
├── context/        # React Context for state management
│   └── AuthContext.js
├── pages/          # Page components
│   ├── Login.js
│   ├── Signup.js
│   ├── Home.js
│   ├── Profile.js
│   ├── CreatePost.js
│   ├── PostDetail.js
│   └── Explore.js
├── services/       # API service layer
│   └── api.js
├── App.js          # Main app component
├── App.css         # Global styles
└── index.js        # Entry point
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| REACT_APP_API_URL | Backend API URL | http://localhost:5000/api |

## Features by Screen

### Login & Signup
- Form validation
- Secure token storage in localStorage
- Automatic redirect on successful auth

### Home Feed
- Posts from followed users
- Like/unlike posts
- Add comments
- User suggestions

### Create Post
- Image URL input with preview
- Caption with character count
- Sample URLs provided

### Profile Page
- User avatar and info
- Posts grid with hover overlay
- Follow/unfollow functionality
- Follower/following counts

### Post Detail
- Full-size image view
- Complete comments list
- Like/comment interactions
- Delete own posts/comments
