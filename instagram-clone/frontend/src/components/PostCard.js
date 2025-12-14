import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiHeart, FiMessageCircle, FiSend, FiBookmark } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { postsAPI } from '../services/api';
import { toast } from 'react-toastify';

const PostCard = ({ post, onUpdate }) => {
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [comments, setComments] = useState(post.comments || []);

  const formatTimeAgo = (date) => {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`;
    return new Date(date).toLocaleDateString();
  };

  const handleLike = async () => {
    try {
      if (isLiked) {
        await postsAPI.unlikePost(post._id);
        setLikesCount(prev => prev - 1);
      } else {
        await postsAPI.likePost(post._id);
        setLikesCount(prev => prev + 1);
      }
      setIsLiked(!isLiked);
    } catch (error) {
      toast.error('Failed to update like');
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim() || submitting) return;

    setSubmitting(true);
    try {
      const response = await postsAPI.addComment(post._id, comment);
      setComments([...comments, response.data]);
      setComment('');
      if (onUpdate) onUpdate();
    } catch (error) {
      toast.error('Failed to add comment');
    }
    setSubmitting(false);
  };

  const handleDoubleClick = () => {
    if (!isLiked) {
      handleLike();
    }
  };

  return (
    <article className="post-card">
      {/* Header */}
      <header className="post-header">
        <Link to={`/profile/${post.user?.username}`}>
          <img
            src={post.user?.profilePicture}
            alt={post.user?.username}
            className="avatar avatar-md"
          />
        </Link>
        <div className="post-user-info">
          <Link to={`/profile/${post.user?.username}`} className="post-username">
            {post.user?.username}
          </Link>
        </div>
      </header>

      {/* Image */}
      <div className="post-image-container" onDoubleClick={handleDoubleClick}>
        <img
          src={post.imageUrl}
          alt="Post"
          className="post-image"
          loading="lazy"
        />
      </div>

      {/* Actions */}
      <div className="post-actions">
        <button 
          className={`post-action-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          {isLiked ? <FaHeart /> : <FiHeart />}
        </button>
        <button 
          className="post-action-btn"
          onClick={() => navigate(`/post/${post._id}`)}
        >
          <FiMessageCircle />
        </button>
        <button className="post-action-btn">
          <FiSend />
        </button>
        <button className="post-action-btn" style={{ marginLeft: 'auto' }}>
          <FiBookmark />
        </button>
      </div>

      {/* Content */}
      <div className="post-content">
        <div className="post-likes">
          {likesCount} {likesCount === 1 ? 'like' : 'likes'}
        </div>

        {post.caption && (
          <p className="post-caption">
            <Link to={`/profile/${post.user?.username}`} className="post-caption-username">
              {post.user?.username}
            </Link>
            {post.caption}
          </p>
        )}

        {comments.length > 0 && (
          <>
            {comments.length > 2 && (
              <div 
                className="post-view-comments"
                onClick={() => navigate(`/post/${post._id}`)}
              >
                View all {comments.length} comments
              </div>
            )}
            <div className="post-comments-preview">
              {comments.slice(-2).map((c) => (
                <div key={c._id} className="post-comment-item">
                  <Link to={`/profile/${c.user?.username}`} className="post-comment-username">
                    {c.user?.username}
                  </Link>
                  <span>{c.text}</span>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="post-time">{formatTimeAgo(post.createdAt)}</div>
      </div>

      {/* Add Comment */}
      <form className="add-comment" onSubmit={handleComment}>
        <input
          type="text"
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button type="submit" disabled={!comment.trim() || submitting}>
          Post
        </button>
      </form>
    </article>
  );
};

export default PostCard;
