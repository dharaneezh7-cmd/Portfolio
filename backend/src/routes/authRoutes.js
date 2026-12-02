import express from 'express';
import { login, logout, me, updatePassword } from '../controllers/authController.js';
import { protect, authorizeAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.post('/logout', protect, logout);
router.get('/me', me);
router.put('/password', protect, authorizeAdmin, updatePassword);

export default router;
