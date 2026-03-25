import { useEffect, useState } from "react";
import { useAuth } from "../store/auth";
import Card from "../components/Card";
import TransactionList from "../components/TransactionList";
import TransferForm from "../components/TransferForm";
import ProfileSettings from "../components/ProfileSettings";
import { api } from "../api/axios";


export default function Dashboard() {
const { user, fetchMe } = useAuth();
const [txns, setTxns] = useState([]);


const load = async () => {
await fetchMe();
const { data } = await api.get("/users/transactions/recent");
setTxns(data);
};


useEffect(() => { load(); }, []);


const acc = user?.accounts?.[0];


return (
<div className="max-w-6xl mx-auto px-4 py-8 grid lg:grid-cols-3 gap-6">
<div className="lg:col-span-2 space-y-6">
<Card title="Account Overview">
<div className="grid sm:grid-cols-3 gap-4">
<div className="card">
<div className="text-dark/60 text-sm">Account</div>
<div className="font-semibold">{acc?.accountNumber || "—"}</div>
</div>
<div className="card">
<div className="text-dark/60 text-sm">Balance</div>
<div className="font-semibold">${Number(acc?.balance || 0).toFixed(2)}</div>
</div>
<div className="card">
<div className="text-dark/60 text-sm">Currency</div>
<div className="font-semibold">{acc?.currency || "USD"}</div>
</div>
</div>
</Card>


<Card title="Recent Transactions">
<TransactionList txns={txns} />
</Card>
</div>


<div className="space-y-6">
<Card title="Transfer Money">
<TransferForm onSuccess={load} />
</Card>
<Card title="Profile Settings">
<ProfileSettings user={user} onUpdated={() => fetchMe()} />
</Card>
</div>
</div>
);
}