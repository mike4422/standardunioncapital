import { prisma } from "../config/db.js";
import { decrypt } from "../utils/crypto.js";


export const me = async (req, res) => {
const user = await prisma.user.findUnique({
where: { id: req.user.id },
include: { accounts: true },
});
if (!user) return res.status(404).json({ message: "Not found" });
const accounts = user.accounts.map((a) => ({
id: a.id,
accountNumber: decrypt(a.accountNumber).replace(/\d(?=\d{4})/g, "*"),
balance: a.balance,
currency: a.currency,
}));
res.json({ id: user.id, email: user.email, fullName: user.fullName, role: user.role, accounts });
};


export const recentTransactions = async (req, res) => {
const account = await prisma.account.findFirst({ where: { userId: req.user.id } });
if (!account) return res.json([]);
const txns = await prisma.transaction.findMany({
where: { accountId: account.id },
orderBy: { createdAt: "desc" },
take: 10,
});
res.json(txns);
};


export const updateProfile = async (req, res) => {
const { fullName } = req.body;
const user = await prisma.user.update({ where: { id: req.user.id }, data: { fullName } });
res.json({ id: user.id, email: user.email, fullName: user.fullName, role: user.role });
};