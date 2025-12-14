import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiGrid, FiHeart, FiMessageCircle, FiSettings } from 'react-icons/fi';
import { usersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Profile = () => {
  const { username } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);

  const isOwnProfile = currentUser?.username === username;

  useEffect(() => {
    fetchProfile();
  }, [username]);

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const response = await usersAPI.getProfile(username);
      setProfile(response.data.user);
      setPosts(response.data.posts);
      setFollowersCount(response.data.user.followersCount);
      setFollowingCount(response.data.user.followingCount);
      
      // Check if current user is following this profile
      if (currentUser && response.data.user.followers) {
        setIsFollowing(
          response.data.user.followers.some(
            follower => follower._id === currentUser._id
          )
        );
      }
    } catch (error) {
      toast.error('User not found');
      navigate('/');
    }
    setLoading(false);
  };

  const handleFollow = async () => {
    try {
      if (isFollowing) {
        await usersAPI.unfollowUser(profile._id);
        setIsFollowing(false);
        setFollowersCount(prev => prev - 1);
        toast.success(`Unfollowed ${profile.username}`);
      } else {
        await usersAPI.followUser(profile._id);
        setIsFollowing(true);
        setFollowersCount(prev => prev + 1);
        toast.success(`Following ${profile.username}`);
      }
    } catch (error) {
      toast.error('Action failed');
    }
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="profile-page">
        <div className="text-center">
          <h2>User not found</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      {/* Profile Header */}
      <header className="profile-header">
        <div className="profile-avatar-container">
          <img
            src={profile.profilePicture}
            alt={profile.username}
            className="avatar avatar-xl"
          />
        </div>

        <div className="profile-info">
          <div className="profile-username-row">
            <h1 className="profile-username">{profile.username}</h1>
            
            {isOwnProfile ? (
              <button className="btn btn-secondary btn-sm">
                <FiSettings /> Edit Profile
              </button>
            ) : (
              <button
                className={`btn ${isFollowing ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                onClick={handleFollow}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </button>
            )}
          </div>

          <div className="profile-stats">
            <div className="profile-stat">
              <span className="profile-stat-value">{posts.length}</span> posts
            </div>
            <div className="profile-stat">
              <span className="profile-stat-value">{followersCount}</span> followers
            </div>
            <div className="profile-stat">
              <span className="profile-stat-value">{followingCount}</span> following
            </div>
          </div>

          <div className="profile-bio">
            {profile.fullName && (
              <div className="profile-fullname">{profile.fullName}</div>
            )}
            {profile.bio && (
              <p className="profile-bio-text">{profile.bio}</p>
            )}
          </div>
        </div>
      </header>

      {/* Posts Section */}
      <section className="profile-posts-section">
        <h3>
          <FiGrid /> Posts
        </h3>

        {posts.length === 0 ? (
          <div className="profile-no-posts">
            <h3>No Posts Yet</h3>
            {isOwnProfile && (
              <p>
                <Link to="/create" className="btn btn-primary">
                  Create Your First Post
                </Link>
              </p>
            )}
          </div>
        ) : (
          <div className="profile-posts-grid">
            {posts.map((post) => (
              <div
                key={post._id}
                className="profile-post-item"
                onClick={() => navigate(`/post/${post._id}`)}
              >
                <img src={post.imageUrl} alt="Post" />
                <div className="profile-post-overlay">
                  <span className="profile-post-stat">
                    <FiHeart /> {post.likes?.length || 0}
                  </span>
                  <span className="profile-post-stat">
                    <FiMessageCircle /> {post.comments?.length || 0}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Profile;
