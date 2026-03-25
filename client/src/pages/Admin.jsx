import { useEffect, useState } from "react";
import { api } from "../api/axios";


function AdminPage() {
const { user } = useAuth();
const [users, setUsers] = useState([]);
const [txns, setTxns] = useState([]);


const load = async () => {
const u = await api.get("/admin/users");
const t = await api.get("/admin/transactions");
setUsers(u.data);
setTxns(t.data);
};


useEffect(() => { load(); }, []);


return (
<div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-6">
<Card title="Users">
<div className="overflow-auto">
<table className="w-full text-sm">
<thead>
<tr className="text-left border-b">
<th className="py-2">Name</th><th>Email</th><th>Role</th><th>Accounts</th>
</tr>
</thead>
<tbody>
{users.map((u) => (
<tr key={u.id} className="border-b">
<td className="py-2">{u.fullName}</td>
<td>{u.email}</td>
<td>{u.role}</td>
<td>{u.accounts.map(a => `${a.accountNumber} ($${Number(a.balance).toFixed(2)})`).join(", ")}</td>
</tr>
))}
</tbody>
</table>
</div>
</Card>


<Card title="Recent Transactions">
<div className="overflow-auto max-h-[500px]">
<table className="w-full text-sm">
<thead>
<tr className="text-left border-b">
<th className="py-2">Type</th><th>Amount</th><th>Description</th><th>Date</th>
</tr>
</thead>
<tbody>
{txns.map((t) => (
<tr key={t.id} className="border-b">
<td className="py-2">{t.type}</td>
<td>{Number(t.amount).toFixed(2)}</td>
<td>{t.description || "—"}</td>
<td>{new Date(t.createdAt).toLocaleString()}</td>
</tr>
))}
</tbody>
</table>
</div>
</Card>
</div>
);
}


export default function Admin() {
return (
<ProtectedRoute role="ADMIN">
<AdminPage />
</ProtectedRoute>
);
}