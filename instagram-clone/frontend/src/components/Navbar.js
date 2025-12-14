import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiHome, FiPlusSquare, FiCompass, FiLogOut, FiSearch } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { usersAPI } from '../services/api';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [searching, setSearching] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const searchUsers = async () => {
      if (searchQuery.trim().length > 0) {
        setSearching(true);
        try {
          const response = await usersAPI.searchUsers(searchQuery);
          setSearchResults(response.data);
          setShowDropdown(true);
        } catch (error) {
          console.error('Search error:', error);
        }
        setSearching(false);
      } else {
        setSearchResults([]);
        setShowDropdown(false);
      }
    };

    const debounce = setTimeout(searchUsers, 300);
    return () => clearTimeout(debounce);
  }, [searchQuery]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleUserClick = (username) => {
    setSearchQuery('');
    setShowDropdown(false);
    navigate(`/profile/${username}`);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Instagram
        </Link>

        <div className="navbar-search" ref={searchRef}>
          <FiSearch className="navbar-search-icon" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => searchQuery.trim() && setShowDropdown(true)}
          />
          
          {showDropdown && (
            <div className="search-dropdown">
              {searching ? (
                <div className="search-no-results">Searching...</div>
              ) : searchResults.length > 0 ? (
                searchResults.map((result) => (
                  <div
                    key={result._id}
                    className="search-result-item"
                    onClick={() => handleUserClick(result.username)}
                  >
                    <img
                      src={result.profilePicture}
                      alt={result.username}
                      className="avatar avatar-md"
                    />
                    <div className="search-result-info">
                      <div className="search-result-username">{result.username}</div>
                      {result.fullName && (
                        <div className="search-result-fullname">{result.fullName}</div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="search-no-results">No results found</div>
              )}
            </div>
          )}
        </div>

        <div className="navbar-actions">
          <Link to="/" className="navbar-action-btn" title="Home">
            <FiHome />
          </Link>
          <Link to="/explore" className="navbar-action-btn" title="Explore">
            <FiCompass />
          </Link>
          <Link to="/create" className="navbar-action-btn" title="Create Post">
            <FiPlusSquare />
          </Link>
          <button onClick={handleLogout} className="navbar-action-btn" title="Logout">
            <FiLogOut />
          </button>
          <Link to={`/profile/${user?.username}`} className="navbar-profile-link">
            <img
              src={user?.profilePicture}
              alt={user?.username}
              className="avatar avatar-sm"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
