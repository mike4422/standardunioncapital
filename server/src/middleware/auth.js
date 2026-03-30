import jwt from "jsonwebtoken";
import { env } from "../config/env.js";


export function requireAuth(req, res, next) {
const header = req.headers.authorization || "";
const token = header.startsWith("Bearer ") ? header.slice(7) : null;
if (!token) return res.status(401).json({ message: "Missing token" });
try {
const payload = jwt.verify(token, env.JWT_SECRET);
req.user = payload; // { id, role }
next();
} catch {
return res.status(401).json({ message: "Invalid token" });
}
}


export function requireAdmin(req, res, next) {
if (req.user?.role !== "ADMIN") return res.status(403).json({ message: "Admin only" });
next();
}


export const getCurrentUser = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        fullName: true,
        email: true,
        accountNumber: true,
        profilePictureUrl: true,
      }
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};