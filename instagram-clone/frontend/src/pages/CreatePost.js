import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiImage } from 'react-icons/fi';
import { postsAPI } from '../services/api';
import { toast } from 'react-toastify';

const CreatePost = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    imageUrl: '',
    caption: ''
  });
  const [loading, setLoading] = useState(false);
  const [previewError, setPreviewError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    if (name === 'imageUrl') {
      setPreviewError(false);
    }
  };

  const handleImageError = () => {
    setPreviewError(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.imageUrl.trim()) {
      toast.error('Please enter an image URL');
      return;
    }

    // Basic URL validation
    try {
      new URL(formData.imageUrl);
    } catch {
      toast.error('Please enter a valid URL');
      return;
    }

    setLoading(true);
    try {
      const response = await postsAPI.createPost(formData);
      toast.success('Post created successfully!');
      navigate(`/post/${response.data._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create post');
    }
    setLoading(false);
  };

  return (
    <div className="create-post-page">
      <div className="create-post-card">
        <h2>Create New Post</h2>

        {/* Image Preview */}
        <div className="create-post-preview">
          {formData.imageUrl && !previewError ? (
            <img
              src={formData.imageUrl}
              alt="Preview"
              onError={handleImageError}
            />
          ) : (
            <div className="create-post-preview-placeholder">
              <FiImage />
              <span>Image Preview</span>
              {previewError && (
                <span style={{ color: 'var(--error-color)', fontSize: '12px' }}>
                  Could not load image. Check the URL.
                </span>
              )}
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Image URL *</label>
            <input
              type="url"
              name="imageUrl"
              className="form-input"
              placeholder="https://example.com/image.jpg"
              value={formData.imageUrl}
              onChange={handleChange}
              required
            />
            <small style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>
              Enter a direct link to an image (jpg, png, gif, etc.)
            </small>
          </div>

          <div className="form-group">
            <label className="form-label">Caption</label>
            <textarea
              name="caption"
              className="form-input form-textarea"
              placeholder="Write a caption..."
              value={formData.caption}
              onChange={handleChange}
              maxLength={2200}
            />
            <small style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>
              {formData.caption.length}/2200
            </small>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={loading || !formData.imageUrl.trim()}
          >
            {loading ? 'Creating...' : 'Share Post'}
          </button>
        </form>

        {/* Sample Image URLs */}
        <div style={{ marginTop: '24px', padding: '16px', background: 'var(--background-color)', borderRadius: '8px' }}>
          <h4 style={{ fontSize: '14px', marginBottom: '8px' }}>Sample Image URLs to try:</h4>
          <ul style={{ fontSize: '12px', color: 'var(--text-secondary)', paddingLeft: '16px' }}>
            <li>https://picsum.photos/800/600</li>
            <li>https://source.unsplash.com/random/800x600</li>
            <li>https://placekitten.com/800/600</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
