import bcrypt from "bcryptjs";
import { prisma } from "../config/db.js";
import { signJwt } from "../utils/jwt.js";
import { encrypt } from "../utils/crypto.js";


export const signup = async (req, res) => {
const { email, password, fullName } = req.body;
const exists = await prisma.user.findUnique({ where: { email } });
if (exists) return res.status(409).json({ message: "Email already in use" });


const hashed = await bcrypt.hash(password, 10);
const user = await prisma.user.create({
data: { email, password: hashed, fullName, role: "USER" },
});


// Create a default account
await prisma.account.create({
data: {
userId: user.id,
accountNumber: encrypt(String(Math.floor(Math.random() * 1e16)).padStart(16, "0")),
balance: 0,
currency: "USD",
},
});


const token = signJwt({ id: user.id, role: user.role });
res.status(201).json({ token, user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role } });
};


export const login = async (req, res) => {
const { email, password } = req.body;
const user = await prisma.user.findUnique({ where: { email } });
if (!user) return res.status(401).json({ message: "Invalid credentials" });
const ok = await bcrypt.compare(password, user.password);
if (!ok) return res.status(401).json({ message: "Invalid credentials" });
const token = signJwt({ id: user.id, role: user.role });
res.json({ token, user: { id: user.id, email: user.email, fullName: user.fullName, role: user.role } });
};