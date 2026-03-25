import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { listUsers, listTransactions } from "../controllers/admin.controller.js";


const router = Router();
router.get("/users", requireAuth, requireAdmin, listUsers);
router.get("/transactions", requireAuth, requireAdmin, listTransactions);
export default router;