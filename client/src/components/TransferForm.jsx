import { useState } from "react";
import { api } from "../api/axios";


export default function TransferForm({ onSuccess }) {
const [to, setTo] = useState("");
const [amount, setAmount] = useState("");
const [desc, setDesc] = useState("");
const [loading, setLoading] = useState(false);
const [msg, setMsg] = useState("");


const submit = async (e) => {
e.preventDefault();
setLoading(true);
setMsg("");
try {
const { data } = await api.post("/tx/transfer", {
toAccountNumber: to,
amount: Number(amount),
description: desc,
});
setMsg("Transfer successful.");
setTo(""); setAmount(""); setDesc("");
onSuccess?.();
} catch (e) {
setMsg(e?.response?.data?.message || "Transfer failed");
} finally { setLoading(false); }
};


return (
<form onSubmit={submit} className="space-y-3">
<div>
<label className="label">To Account Number</label>
<input className="input" value={to} onChange={(e) => setTo(e.target.value)} placeholder="16-digit number" />
</div>
<div>
<label className="label">Amount (USD)</label>
<input type="number" step="0.01" className="input" value={amount} onChange={(e) => setAmount(e.target.value)} />
</div>
<div>
<label className="label">Description</label>
<input className="input" value={desc} onChange={(e) => setDesc(e.target.value)} />
</div>
{msg && <p className="text-sm">{msg}</p>}
<button disabled={loading} className="btn-primary w-full">{loading ? "Sending..." : "Send"}</button>
</form>
);
}