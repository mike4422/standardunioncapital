import { prisma } from "../config/db.js";
import { decrypt } from "../utils/crypto.js";


export const transfer = async (req, res) => {
const { toAccountNumber, amount, description } = req.body;
const fromAcc = await prisma.account.findFirst({ where: { userId: req.user.id } });
if (!fromAcc) return res.status(400).json({ message: "No source account" });
if (Number(fromAcc.balance) < amount) return res.status(400).json({ message: "Insufficient funds" });


// Find destination by decrypted number (simple scan for demo — in prod keep a hash index)
const all = await prisma.account.findMany();
const to = all.find((a) => decrypt(a.accountNumber) === toAccountNumber);
if (!to) return res.status(404).json({ message: "Destination account not found" });


const result = await prisma.$transaction(async (tx) => {
const updatedFrom = await tx.account.update({
where: { id: fromAcc.id },
data: { balance: Number(fromAcc.balance) - amount },
});
const updatedTo = await tx.account.update({
where: { id: to.id },
data: { balance: Number(to.balance) + amount },
});


await tx.transaction.create({
data: {
userId: req.user.id,
accountId: fromAcc.id,
type: "TRANSFER",
amount: -amount,
description: description || `Transfer to ****${toAccountNumber.slice(-4)}`,
},
});


await tx.transaction.create({
data: {
userId: to.userId,
accountId: to.id,
type: "TRANSFER",
amount: amount,
description: description || `Transfer from ****${decrypt(fromAcc.accountNumber).slice(-4)}`,
},
});


return { from: updatedFrom, to: updatedTo };
});


res.json({ message: "Transfer complete", balances: { from: result.from.balance, to: result.to.balance } });
};