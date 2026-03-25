export default function TransactionList({ txns }) {
return (
<ul className="divide-y">
{txns.map((t) => (
<li key={t.id} className="py-2 flex items-center justify-between text-sm">
<div>
<div className="font-medium">{t.type}</div>
<div className="text-dark/60">{t.description || "—"}</div>
</div>
<div className={Number(t.amount) >= 0 ? "text-green-600" : "text-red-600"}>
{Number(t.amount) >= 0 ? "+" : ""}{Number(t.amount).toFixed(2)}
</div>
</li>
))}
</ul>
);
}