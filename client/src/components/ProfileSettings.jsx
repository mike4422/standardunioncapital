import { useState } from "react";
import { api } from "../api/axios";


export default function ProfileSettings({ user, onUpdated }) {
const [fullName, setFullName] = useState(user?.fullName || "");
const [msg, setMsg] = useState("");


const submit = async (e) => {
e.preventDefault();
try {
const { data } = await api.put("/users/profile", { fullName });
onUpdated?.(data);
setMsg("Profile successfully updated.");
} catch {
setMsg("Update failed");
}
};


return (
<form onSubmit={submit} className="space-y-3">
<div>
<label className="label">Full Name</label>
<input className="input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
</div>
{msg && <div className={msg.includes("successfully") ? "bg-green-50 text-green-700 p-2 rounded" : "bg-red-50 text-red-700 p-2 rounded"}>{msg}</div>}
<button className="btn-primary">Save</button>
</form>
);
}