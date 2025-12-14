import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { postsAPI, usersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Home = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchFeed();
    fetchSuggestions();
  }, []);

  const fetchFeed = async (pageNum = 1) => {
    try {
      const response = await postsAPI.getFeed(pageNum);
      if (pageNum === 1) {
        setPosts(response.data.posts);
      } else {
        setPosts(prev => [...prev, ...response.data.posts]);
      }
      setHasMore(pageNum < response.data.totalPages);
      setPage(pageNum);
    } catch (error) {
      toast.error('Failed to load feed');
    }
    setLoading(false);
  };

  const fetchSuggestions = async () => {
    try {
      const response = await usersAPI.getAllUsers();
      setSuggestions(response.data.filter(u => !u.isFollowing).slice(0, 5));
    } catch (error) {
      console.error('Failed to load suggestions:', error);
    }
  };

  const handleFollow = async (userId) => {
    try {
      await usersAPI.followUser(userId);
      setSuggestions(prev => prev.filter(u => u._id !== userId));
      toast.success('User followed!');
      // Refresh feed to include new user's posts
      fetchFeed(1);
    } catch (error) {
      toast.error('Failed to follow user');
    }
  };

  const loadMore = () => {
    if (hasMore && !loading) {
      fetchFeed(page + 1);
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
    <div className="home-page" style={{ display: 'flex', gap: '32px', maxWidth: '935px', margin: '0 auto' }}>
      <div style={{ flex: 1, maxWidth: '600px' }}>
        {posts.length === 0 ? (
          <div className="feed-empty card">
            <h3>Welcome to Instagram!</h3>
            <p>Follow some users to see their posts in your feed, or explore to discover content.</p>
            <Link to="/explore" className="btn btn-primary">
              Explore Posts
            </Link>
          </div>
        ) : (
          <>
            {posts.map((post) => (
              <PostCard key={post._id} post={post} onUpdate={() => fetchFeed(1)} />
            ))}
            
            {hasMore && (
              <button 
                onClick={loadMore} 
                className="btn btn-secondary btn-block"
                style={{ marginBottom: '20px' }}
              >
                Load More
              </button>
            )}
          </>
        )}
      </div>

      {/* Suggestions Sidebar */}
      <aside className="suggestions-sidebar" style={{ width: '320px' }}>
        <div className="suggestions-user">
          <Link to={`/profile/${user?.username}`}>
            <img
              src={user?.profilePicture}
              alt={user?.username}
              className="avatar avatar-lg"
            />
          </Link>
          <div className="suggestions-user-info">
            <Link to={`/profile/${user?.username}`} className="suggestions-username">
              {user?.username}
            </Link>
            <div className="suggestions-fullname">{user?.fullName}</div>
          </div>
        </div>

        {suggestions.length > 0 && (
          <>
            <div className="suggestions-header">
              <h4>Suggestions For You</h4>
            </div>
            <div className="suggestions-list">
              {suggestions.map((suggestion) => (
                <div key={suggestion._id} className="suggestion-item">
                  <Link to={`/profile/${suggestion.username}`}>
                    <img
                      src={suggestion.profilePicture}
                      alt={suggestion.username}
                      className="avatar avatar-md"
                    />
                  </Link>
                  <div className="suggestion-info">
                    <Link to={`/profile/${suggestion.username}`} className="suggestion-username">
                      {suggestion.username}
                    </Link>
                    {suggestion.fullName && (
                      <div className="suggestion-fullname">{suggestion.fullName}</div>
                    )}
                  </div>
                  <button
                    className="suggestion-follow-btn"
                    onClick={() => handleFollow(suggestion._id)}
                  >
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        <footer style={{ marginTop: '24px', fontSize: '11px', color: '#c7c7c7' }}>
          <p>© 2024 Instagram Clone - Built with MERN Stack</p>
        </footer>
      </aside>
    </div>
  );
};

export default Home;
