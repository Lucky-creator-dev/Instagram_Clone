import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiHeart, FiMessageCircle, FiSend, FiBookmark, FiTrash2 } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { postsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await postsAPI.getPost(id);
      setPost(response.data);
      setIsLiked(response.data.isLiked);
      setLikesCount(response.data.likes?.length || 0);
    } catch (error) {
      toast.error('Post not found');
      navigate('/');
    }
    setLoading(false);
  };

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
      setPost({
        ...post,
        comments: [...post.comments, response.data]
      });
      setComment('');
      toast.success('Comment added');
    } catch (error) {
      toast.error('Failed to add comment');
    }
    setSubmitting(false);
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    
    try {
      await postsAPI.deleteComment(post._id, commentId);
      setPost({
        ...post,
        comments: post.comments.filter(c => c._id !== commentId)
      });
      toast.success('Comment deleted');
    } catch (error) {
      toast.error('Failed to delete comment');
    }
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    
    try {
      await postsAPI.deletePost(post._id);
      toast.success('Post deleted');
      navigate('/');
    } catch (error) {
      toast.error('Failed to delete post');
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="post-detail-page">
        <div className="text-center">
          <h2>Post not found</h2>
        </div>
      </div>
    );
  }

  const isOwnPost = currentUser?._id === post.user?._id;

  return (
    <div className="post-detail-page">
      <div className="post-detail-card">
        {/* Image Section */}
        <div className="post-detail-image">
          <img src={post.imageUrl} alt="Post" />
        </div>

        {/* Content Section */}
        <div className="post-detail-content">
          {/* Header */}
          <header className="post-detail-header">
            <Link to={`/profile/${post.user?.username}`}>
              <img
                src={post.user?.profilePicture}
                alt={post.user?.username}
                className="avatar avatar-md"
              />
            </Link>
            <div className="post-detail-user-info">
              <Link to={`/profile/${post.user?.username}`} className="post-detail-username">
                {post.user?.username}
              </Link>
            </div>
            {isOwnPost && (
              <button
                onClick={handleDeletePost}
                className="btn btn-sm"
                style={{ color: 'var(--error-color)' }}
              >
                <FiTrash2 />
              </button>
            )}
          </header>

          {/* Comments Section */}
          <div className="post-detail-comments">
            {/* Caption as first comment */}
            {post.caption && (
              <div className="post-detail-caption">
                <Link to={`/profile/${post.user?.username}`}>
                  <img
                    src={post.user?.profilePicture}
                    alt={post.user?.username}
                    className="avatar avatar-md"
                  />
                </Link>
                <div className="post-detail-caption-content">
                  <p className="post-detail-caption-text">
                    <Link 
                      to={`/profile/${post.user?.username}`} 
                      className="post-detail-caption-username"
                    >
                      {post.user?.username}
                    </Link>
                    {post.caption}
                  </p>
                  <div className="post-detail-caption-time">
                    {formatTimeAgo(post.createdAt)}
                  </div>
                </div>
              </div>
            )}

            {/* Comments */}
            {post.comments?.map((c) => (
              <div key={c._id} className="comment-item">
                <Link to={`/profile/${c.user?.username}`}>
                  <img
                    src={c.user?.profilePicture}
                    alt={c.user?.username}
                    className="avatar avatar-md"
                  />
                </Link>
                <div className="comment-content">
                  <p className="comment-text">
                    <Link to={`/profile/${c.user?.username}`} className="comment-username">
                      {c.user?.username}
                    </Link>
                    {c.text}
                  </p>
                  <div className="comment-time">
                    {formatTimeAgo(c.createdAt)}
                    {currentUser?._id === c.user?._id && (
                      <button
                        onClick={() => handleDeleteComment(c._id)}
                        style={{ 
                          marginLeft: '12px', 
                          color: 'var(--error-color)', 
                          background: 'none',
                          fontSize: '12px'
                        }}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="post-detail-actions">
            <div className="post-detail-actions-row">
              <button 
                className={`post-action-btn ${isLiked ? 'liked' : ''}`}
                onClick={handleLike}
              >
                {isLiked ? <FaHeart /> : <FiHeart />}
              </button>
              <button className="post-action-btn">
                <FiMessageCircle />
              </button>
              <button className="post-action-btn">
                <FiSend />
              </button>
              <button className="post-action-btn" style={{ marginLeft: 'auto' }}>
                <FiBookmark />
              </button>
            </div>
            <div className="post-detail-likes">
              {likesCount} {likesCount === 1 ? 'like' : 'likes'}
            </div>
            <div className="post-detail-time">{formatTimeAgo(post.createdAt)}</div>
          </div>

          {/* Add Comment */}
          <form className="post-detail-add-comment" onSubmit={handleComment}>
            <input
              type="text"
              placeholder="Add a comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <button type="submit" disabled={!comment.trim() || submitting}>
              {submitting ? '...' : 'Post'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
