import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiHeart, FiMessageCircle } from 'react-icons/fi';
import { postsAPI } from '../services/api';
import { toast } from 'react-toastify';

const Explore = () => {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async (pageNum = 1) => {
    try {
      const response = await postsAPI.getAllPosts(pageNum, 12);
      if (pageNum === 1) {
        setPosts(response.data.posts);
      } else {
        setPosts(prev => [...prev, ...response.data.posts]);
      }
      setHasMore(pageNum < response.data.totalPages);
      setPage(pageNum);
    } catch (error) {
      toast.error('Failed to load posts');
    }
    setLoading(false);
  };

  const loadMore = () => {
    if (hasMore && !loading) {
      fetchPosts(page + 1);
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="explore-page">
      <h2 style={{ marginBottom: '24px', fontWeight: '600' }}>Explore</h2>
      
      {posts.length === 0 ? (
        <div className="text-center" style={{ padding: '60px 20px' }}>
          <h3>No posts yet</h3>
          <p className="text-secondary">Be the first to share something!</p>
        </div>
      ) : (
        <>
          <div className="explore-grid">
            {posts.map((post) => (
              <div
                key={post._id}
                className="explore-post-item"
                onClick={() => navigate(`/post/${post._id}`)}
              >
                <img src={post.imageUrl} alt="Post" loading="lazy" />
                <div className="explore-post-overlay">
                  <span className="explore-post-stat">
                    <FiHeart /> {post.likes?.length || 0}
                  </span>
                  <span className="explore-post-stat">
                    <FiMessageCircle /> {post.comments?.length || 0}
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          {hasMore && (
            <button 
              onClick={loadMore} 
              className="btn btn-secondary btn-block"
              style={{ marginTop: '24px' }}
            >
              Load More
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default Explore;
