// server/src/routes/auth.route.js
import express from 'express';
import { signup, login, verifyOtp, getCurrentUser, getNotifications, markAllAsRead } from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.js';   

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/verify-otp', verifyOtp);

// PROTECTED ROUTE - Get current user
router.get('/me', requireAuth, getCurrentUser);

router.get('/notifications', requireAuth, getNotifications);
router.patch('/notifications/mark-all-read', requireAuth, markAllAsRead);

export default router;