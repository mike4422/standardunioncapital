import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { transfer } from "../controllers/transaction.controller.js";
import { validate } from "../middleware/validate.js";
import { transferSchema } from "../validators/transaction.validators.js";


const router = Router();
router.post("/transfer", requireAuth, validate(transferSchema), transfer);
export default router;