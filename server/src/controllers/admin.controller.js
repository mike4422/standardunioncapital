import { prisma } from "../config/db.js";
import { decrypt } from "../utils/crypto.js";


export const listUsers = async (req, res) => {
const users = await prisma.user.findMany({ include: { accounts: true } });
res.json(
users.map((u) => ({
id: u.id,
email: u.email,
fullName: u.fullName,
role: u.role,
accounts: u.accounts.map((a) => ({
id: a.id,
accountNumber: decrypt(a.accountNumber).replace(/\d(?=\d{4})/g, "*"),
balance: a.balance,
})),
}))
);
};


export const listTransactions = async (_req, res) => {
const txns = await prisma.transaction.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
res.json(txns);
};