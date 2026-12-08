const API_BASE_URL = 'http://localhost:5001/api';

export const api = {
  // Auth API
  login: async (credentials) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });
      return await res.json();
    } catch (err) {
      console.warn('Backend API offline, falling back to local state:', err);
      return null;
    }
  },

  register: async (userData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });
      return await res.json();
    } catch (err) {
      console.warn('Backend API offline, falling back to local state:', err);
      return null;
    }
  },

  updateProfile: async (id, profileData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/profile/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData)
      });
      return await res.json();
    } catch (err) {
      console.warn('Backend API offline, falling back to local state:', err);
      return null;
    }
  },

  // Posts CRUD API
  getPosts: async (params = {}) => {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${API_BASE_URL}/posts?${query}`);
      return await res.json();
    } catch (err) {
      console.warn('Backend API offline, falling back to local state:', err);
      return null;
    }
  },

  createPost: async (postData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData)
      });
      return await res.json();
    } catch (err) {
      console.warn('Backend API offline, falling back to local state:', err);
      return null;
    }
  },

  updatePost: async (id, postData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData)
      });
      return await res.json();
    } catch (err) {
      console.warn('Backend API offline, falling back to local state:', err);
      return null;
    }
  },

  deletePost: async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/posts/${id}`, {
        method: 'DELETE'
      });
      return await res.json();
    } catch (err) {
      console.warn('Backend API offline, falling back to local state:', err);
      return null;
    }
  }
};
