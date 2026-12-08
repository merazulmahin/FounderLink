import { UserModel } from '../models/userModel.js';

// Auth Controller (MVC: Controller)
export const AuthController = {
  // Handle User Registration
  register: async (req, res) => {
    try {
      const { name, email, password, role, headline, bio, skills, location, experience, education } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
      }

      // Check if user already exists in PostgreSQL
      const existingUser = await UserModel.findByEmail(email);
      if (existingUser) {
        return res.status(409).json({ success: false, message: 'A user with this email already exists.' });
      }

      const newUser = await UserModel.create({
        name,
        email,
        password,
        role: role || headline || 'Aspiring Entrepreneur',
        headline: headline || 'Looking for co-founders to build impactful startups',
        bio: bio || 'Passionate about building scalable products and collaborating with ambitious entrepreneurs.',
        skills: Array.isArray(skills) ? skills : (skills ? skills.split(',').map(s => s.trim()) : ['Startup Enthusiast']),
        location: location || 'Remote',
        experience: experience || 'Entrepreneur / Builder',
        education: education || 'Self-taught & University'
      });

      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        user: newUser
      });
    } catch (error) {
      console.error('Registration Error:', error);
      return res.status(500).json({ success: false, message: 'Server error during registration', error: error.message });
    }
  },

  // Handle User Login
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password are required.' });
      }

      const user = await UserModel.findByEmail(email);
      if (!user || user.password !== password) {
        return res.status(401).json({ success: false, message: 'Invalid email or password.' });
      }

      return res.status(200).json({
        success: true,
        message: `Welcome back, ${user.name}!`,
        user
      });
    } catch (error) {
      console.error('Login Error:', error);
      return res.status(500).json({ success: false, message: 'Server error during login', error: error.message });
    }
  },

  // Get User Profile
  getProfile: async (req, res) => {
    try {
      const { id } = req.params;
      const user = await UserModel.findById(id);

      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found.' });
      }

      return res.status(200).json({ success: true, user });
    } catch (error) {
      console.error('Get Profile Error:', error);
      return res.status(500).json({ success: false, message: 'Server error retrieving profile', error: error.message });
    }
  },

  // Update User Profile
  updateProfile: async (req, res) => {
    try {
      const { id } = req.params;
      const updatedUser = await UserModel.update(id, req.body);

      if (!updatedUser) {
        return res.status(404).json({ success: false, message: 'User not found to update.' });
      }

      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        user: updatedUser
      });
    } catch (error) {
      console.error('Update Profile Error:', error);
      return res.status(500).json({ success: false, message: 'Server error updating profile', error: error.message });
    }
  }
};
