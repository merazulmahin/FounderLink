import { PostModel } from '../models/postModel.js';

// Startup Post Controller (MVC: Controller)
export const PostController = {
  // Get all posts with query filters (CRUD: Read All)
  getAllPosts: async (req, res) => {
    try {
      const { search, category, stage, authorId } = req.query;
      const posts = await PostModel.getAll({ search, category, stage, authorId });
      return res.status(200).json({
        success: true,
        count: posts.length,
        posts
      });
    } catch (error) {
      console.error('Get All Posts Error:', error);
      return res.status(500).json({ success: false, message: 'Server error fetching posts', error: error.message });
    }
  },

  // Get single post by ID (CRUD: Read Single)
  getPostById: async (req, res) => {
    try {
      const { id } = req.params;
      const post = await PostModel.findById(id);

      if (!post) {
        return res.status(404).json({ success: false, message: 'Startup post not found.' });
      }

      return res.status(200).json({ success: true, post });
    } catch (error) {
      console.error('Get Post By ID Error:', error);
      return res.status(500).json({ success: false, message: 'Server error fetching post', error: error.message });
    }
  },

  // Create new post (CRUD: Create)
  createPost: async (req, res) => {
    try {
      const { 
        title, 
        tagline, 
        category, 
        stage, 
        equity, 
        location, 
        requiredRoles, 
        requiredSkills, 
        description,
        authorId,
        authorName,
        authorHeadline,
        authorAvatar,
        authorEmail
      } = req.body;

      if (!title || !tagline || !description) {
        return res.status(400).json({ success: false, message: 'Title, tagline, and description are required.' });
      }

      const newPost = await PostModel.create({
        title,
        tagline,
        category: category || 'Artificial Intelligence',
        stage: stage || 'Idea Stage',
        equity: equity || 'Negotiable Equity',
        location: location || 'Remote',
        requiredRoles: Array.isArray(requiredRoles) ? requiredRoles : (requiredRoles ? requiredRoles.split(',').map(r => r.trim()) : []),
        requiredSkills: Array.isArray(requiredSkills) ? requiredSkills : (requiredSkills ? requiredSkills.split(',').map(s => s.trim()) : []),
        description,
        authorId: authorId || 'usr_anonymous',
        authorName: authorName || 'Anonymous Founder',
        authorHeadline: authorHeadline || 'Startup Founder',
        authorAvatar: authorAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        authorEmail: authorEmail || 'contact@founderlink.dev'
      });

      return res.status(201).json({
        success: true,
        message: 'Startup post created successfully',
        post: newPost
      });
    } catch (error) {
      console.error('Create Post Error:', error);
      return res.status(500).json({ success: false, message: 'Server error creating post', error: error.message });
    }
  },

  // Update existing post (CRUD: Update)
  updatePost: async (req, res) => {
    try {
      const { id } = req.params;
      const updatedPost = await PostModel.update(id, req.body);

      if (!updatedPost) {
        return res.status(404).json({ success: false, message: 'Post not found to update.' });
      }

      return res.status(200).json({
        success: true,
        message: 'Startup post updated successfully',
        post: updatedPost
      });
    } catch (error) {
      console.error('Update Post Error:', error);
      return res.status(500).json({ success: false, message: 'Server error updating post', error: error.message });
    }
  },

  // Delete post (CRUD: Delete)
  deletePost: async (req, res) => {
    try {
      const { id } = req.params;
      const wasDeleted = await PostModel.delete(id);

      if (!wasDeleted) {
        return res.status(404).json({ success: false, message: 'Post not found to delete.' });
      }

      return res.status(200).json({
        success: true,
        message: 'Startup post deleted successfully'
      });
    } catch (error) {
      console.error('Delete Post Error:', error);
      return res.status(500).json({ success: false, message: 'Server error deleting post', error: error.message });
    }
  }
};
