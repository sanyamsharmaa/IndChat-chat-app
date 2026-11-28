import { Router } from 'express';
import { register, login, logout, getCurrentUser } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const authRouter = new Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/logout', logout);
authRouter.get('/me', protect, getCurrentUser);

export default authRouter;
