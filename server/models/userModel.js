import { query } from '../config/db.js';

// User Model - PostgreSQL Data Access Layer (MVC: Model)
export const UserModel = {
  // Get all users
  getAll: async () => {
    const res = await query('SELECT * FROM users ORDER BY created_at ASC');
    return res.rows;
  },

  // Find user by ID
  findById: async (id) => {
    const res = await query('SELECT * FROM users WHERE id = $1', [id]);
    return res.rows[0] || null;
  },

  // Find user by Email
  findByEmail: async (email) => {
    const res = await query('SELECT * FROM users WHERE LOWER(email) = LOWER($1)', [email]);
    return res.rows[0] || null;
  },

  // Create new user in PostgreSQL
  create: async (userData) => {
    const id = `usr_${Date.now()}`;
    const avatar = userData.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(userData.name)}`;
    const skillsJson = JSON.stringify(Array.isArray(userData.skills) ? userData.skills : []);

    const res = await query(
      `INSERT INTO users (id, name, email, password, role, headline, bio, skills, location, avatar, experience, education)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING *`,
      [
        id,
        userData.name,
        userData.email,
        userData.password,
        userData.role || 'Aspiring Entrepreneur',
        userData.headline || 'Looking for co-founders to build startups',
        userData.bio || 'Passionate about building scalable products.',
        skillsJson,
        userData.location || 'Remote',
        avatar,
        userData.experience || 'Builder',
        userData.education || 'University'
      ]
    );

    return res.rows[0];
  },

  // Update user profile in PostgreSQL
  update: async (id, updateData) => {
    const existing = await UserModel.findById(id);
    if (!existing) return null;

    const name = updateData.name !== undefined ? updateData.name : existing.name;
    const headline = updateData.headline !== undefined ? updateData.headline : existing.headline;
    const role = updateData.role !== undefined ? updateData.role : existing.role;
    const bio = updateData.bio !== undefined ? updateData.bio : existing.bio;
    const skills = updateData.skills !== undefined ? JSON.stringify(updateData.skills) : JSON.stringify(existing.skills || []);
    const location = updateData.location !== undefined ? updateData.location : existing.location;
    const experience = updateData.experience !== undefined ? updateData.experience : existing.experience;
    const education = updateData.education !== undefined ? updateData.education : existing.education;
    const avatar = updateData.avatar !== undefined ? updateData.avatar : existing.avatar;

    const res = await query(
      `UPDATE users
       SET name = $1, headline = $2, role = $3, bio = $4, skills = $5, location = $6, experience = $7, education = $8, avatar = $9
       WHERE id = $10
       RETURNING *`,
      [name, headline, role, bio, skills, location, experience, education, avatar, id]
    );

    const updatedUser = res.rows[0];

    // Also update authorName / authorHeadline across user's startup posts
    await query(
      `UPDATE startup_posts 
       SET author_name = $1, author_headline = $2, author_avatar = $3
       WHERE author_id = $4`,
      [updatedUser.name, updatedUser.headline, updatedUser.avatar, id]
    );

    return updatedUser;
  }
};
