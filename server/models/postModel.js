import { query } from '../config/db.js';

// Helper to format PostgreSQL row to standard JSON object
const formatPost = (row) => {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    tagline: row.tagline,
    category: row.category,
    stage: row.stage,
    equity: row.equity,
    location: row.location,
    requiredRoles: typeof row.required_roles === 'string' ? JSON.parse(row.required_roles) : (row.required_roles || []),
    requiredSkills: typeof row.required_skills === 'string' ? JSON.parse(row.required_skills) : (row.required_skills || []),
    description: row.description,
    authorId: row.author_id,
    authorName: row.author_name,
    authorHeadline: row.author_headline,
    authorAvatar: row.author_avatar,
    authorEmail: row.author_email,
    createdAt: row.created_at
  };
};

// Startup Post Model - PostgreSQL Data Access Layer (MVC: Model)
export const PostModel = {
  // Get all startup posts with query filters
  getAll: async ({ search, category, stage, authorId } = {}) => {
    let sql = 'SELECT * FROM startup_posts WHERE 1=1';
    const params = [];

    if (authorId) {
      params.push(authorId);
      sql += ` AND author_id = $${params.length}`;
    }

    if (category && category !== 'All Categories') {
      params.push(category);
      sql += ` AND category = $${params.length}`;
    }

    if (stage && stage !== 'All Stages') {
      params.push(stage);
      sql += ` AND stage = $${params.length}`;
    }

    if (search && search.trim()) {
      params.push(`%${search.toLowerCase().trim()}%`);
      const idx = params.length;
      sql += ` AND (
        LOWER(title) LIKE $${idx} OR 
        LOWER(tagline) LIKE $${idx} OR 
        LOWER(description) LIKE $${idx} OR 
        LOWER(author_name) LIKE $${idx} OR
        CAST(required_skills AS TEXT) ILIKE $${idx} OR
        CAST(required_roles AS TEXT) ILIKE $${idx}
      )`;
    }

    sql += ' ORDER BY created_at DESC';

    const res = await query(sql, params);
    return res.rows.map(formatPost);
  },

  // Get single post by ID
  findById: async (id) => {
    const res = await query('SELECT * FROM startup_posts WHERE id = $1', [id]);
    return formatPost(res.rows[0]);
  },

  // Create new startup post (CRUD: C)
  create: async (postData) => {
    const id = `post_${Date.now()}`;
    const createdAt = new Date().toISOString().split('T')[0];
    const rolesJson = JSON.stringify(Array.isArray(postData.requiredRoles) ? postData.requiredRoles : []);
    const skillsJson = JSON.stringify(Array.isArray(postData.requiredSkills) ? postData.requiredSkills : []);

    const res = await query(
      `INSERT INTO startup_posts (
        id, title, tagline, category, stage, equity, location, 
        required_roles, required_skills, description, 
        author_id, author_name, author_headline, author_avatar, author_email, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
      RETURNING *`,
      [
        id,
        postData.title,
        postData.tagline,
        postData.category || 'Artificial Intelligence',
        postData.stage || 'Idea Stage',
        postData.equity || 'Negotiable Equity',
        postData.location || 'Remote',
        rolesJson,
        skillsJson,
        postData.description,
        postData.authorId || 'usr_anonymous',
        postData.authorName || 'Anonymous Founder',
        postData.authorHeadline || 'Startup Founder',
        postData.authorAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        postData.authorEmail || 'contact@founderlink.dev',
        createdAt
      ]
    );

    return formatPost(res.rows[0]);
  },

  // Update existing startup post (CRUD: U)
  update: async (id, updateData) => {
    const existing = await PostModel.findById(id);
    if (!existing) return null;

    const title = updateData.title !== undefined ? updateData.title : existing.title;
    const tagline = updateData.tagline !== undefined ? updateData.tagline : existing.tagline;
    const category = updateData.category !== undefined ? updateData.category : existing.category;
    const stage = updateData.stage !== undefined ? updateData.stage : existing.stage;
    const equity = updateData.equity !== undefined ? updateData.equity : existing.equity;
    const location = updateData.location !== undefined ? updateData.location : existing.location;
    const rolesJson = updateData.requiredRoles !== undefined ? JSON.stringify(updateData.requiredRoles) : JSON.stringify(existing.requiredRoles);
    const skillsJson = updateData.requiredSkills !== undefined ? JSON.stringify(updateData.requiredSkills) : JSON.stringify(existing.requiredSkills);
    const description = updateData.description !== undefined ? updateData.description : existing.description;

    const res = await query(
      `UPDATE startup_posts
       SET title = $1, tagline = $2, category = $3, stage = $4, equity = $5, location = $6, required_roles = $7, required_skills = $8, description = $9
       WHERE id = $10
       RETURNING *`,
      [title, tagline, category, stage, equity, location, rolesJson, skillsJson, description, id]
    );

    return formatPost(res.rows[0]);
  },

  // Delete startup post (CRUD: D)
  delete: async (id) => {
    const res = await query('DELETE FROM startup_posts WHERE id = $1', [id]);
    return res.rowCount > 0;
  }
};
