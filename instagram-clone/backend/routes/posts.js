const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { protect } = require('../middleware/auth');
const {
  createPost,
  getAllPosts,
  getFeed,
  getPost,
  likePost,
  unlikePost,
  deletePost,
  addComment,
  deleteComment
} = require('../controllers/postController');

// Validation rules
const postValidation = [
  body('imageUrl')
    .notEmpty()
    .withMessage('Image URL is required')
    .isURL()
    .withMessage('Please enter a valid URL'),
  body('caption')
    .optional()
    .isLength({ max: 2200 })
    .withMessage('Caption cannot exceed 2200 characters')
];

const commentValidation = [
  body('text')
    .notEmpty()
    .withMessage('Comment text is required')
    .isLength({ max: 1000 })
    .withMessage('Comment cannot exceed 1000 characters')
];

// Routes
router.post('/', protect, postValidation, createPost);
router.get('/', protect, getAllPosts);
router.get('/feed', protect, getFeed);
router.get('/:id', protect, getPost);
router.post('/:id/like', protect, likePost);
router.post('/:id/unlike', protect, unlikePost);
router.delete('/:id', protect, deletePost);
router.post('/:id/comments', protect, commentValidation, addComment);
router.delete('/:postId/comments/:commentId', protect, deleteComment);

module.exports = router;
