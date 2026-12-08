import express from 'express';
import { AuthController } from '../controllers/authController.js';

const router = express.Router();

// Auth Endpoints (MVC: Routes -> AuthController)
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.get('/profile/:id', AuthController.getProfile);
router.put('/profile/:id', AuthController.updateProfile);

export default router;
