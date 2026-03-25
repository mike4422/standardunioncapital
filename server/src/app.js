import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";
import { authLimiter, apiLimiter } from "./middleware/rateLimit.js";
import { errorHandler } from "./middleware/error.js";


import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import txnRoutes from "./routes/transaction.routes.js";
import adminRoutes from "./routes/admin.routes.js";


const app = express();
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));


app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/users", apiLimiter, userRoutes);
app.use("/api/tx", apiLimiter, txnRoutes);
app.use("/api/admin", apiLimiter, adminRoutes);


app.use(errorHandler);
export default app;