import dotenv from "dotenv";
dotenv.config();


export const env = {
NODE_ENV: process.env.NODE_ENV || "development",
PORT: process.env.PORT || 4000,
DATABASE_URL: process.env.DATABASE_URL,
JWT_SECRET: process.env.JWT_SECRET,
JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
CLIENT_ORIGIN: process.env.CLIENT_ORIGIN || "http://localhost:5173",
FIELD_SECRET_KEY: process.env.FIELD_SECRET_KEY,
};