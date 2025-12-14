const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getUserProfile,
  followUser,
  unfollowUser,
  getAllUsers,
  updateProfile,
  searchUsers
} = require('../controllers/userController');

// Protected routes
router.get('/', protect, getAllUsers);
router.get('/search/:query', protect, searchUsers);
router.put('/profile', protect, updateProfile);
router.get('/:username', getUserProfile);
router.post('/:id/follow', protect, followUser);
router.post('/:id/unfollow', protect, unfollowUser);

module.exports = router;
