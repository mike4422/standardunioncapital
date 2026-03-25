import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { me, recentTransactions, updateProfile } from "../controllers/user.controller.js";


const router = Router();
router.get("/me", requireAuth, me);
router.get("/transactions/recent", requireAuth, recentTransactions);
router.put("/profile", requireAuth, updateProfile);
export default router;