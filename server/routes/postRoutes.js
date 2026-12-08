import express from 'express';
import { PostController } from '../controllers/postController.js';

const router = express.Router();

// Startup Posts CRUD Endpoints (MVC: Routes -> PostController)
// 1. Read All (GET /api/posts)
router.get('/', PostController.getAllPosts);

// 2. Read Single (GET /api/posts/:id)
router.get('/:id', PostController.getPostById);

// 3. Create (POST /api/posts)
router.post('/', PostController.createPost);

// 4. Update (PUT /api/posts/:id)
router.put('/:id', PostController.updatePost);

// 5. Delete (DELETE /api/posts/:id)
router.delete('/:id', PostController.deletePost);

export default router;
