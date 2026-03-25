import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../store/auth";


export default function Signup() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [fullName, setFullName] = useState("");
const [error, setError] = useState("");
const { signup } = useAuth();
const nav = useNavigate();


const submit = async (e) => {
e.preventDefault();
setError("");
try {
await signup({ email, password, fullName });
nav("/dashboard");
} catch (e) {
setError(e?.response?.data?.message || "Signup failed");
}
};


return (
<div className="max-w-md mx-auto px-4 py-12">
<h1 className="text-2xl font-semibold text-dark mb-4">Create account</h1>
{error && <div className="bg-red-50 text-red-700 p-2 rounded mb-3">{error}</div>}
<form onSubmit={submit} className="space-y-3">
<div>
<label className="label">Full Name</label>
<input className="input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
</div>
<div>
<label className="label">Email</label>
<input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
</div>
<div>
<label className="label">Password</label>
<input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
</div>
<button className="btn-primary w-full">Create account</button>
</form>
<p className="text-sm mt-3">Have an account? <Link to="/login" className="text-primary">Sign in</Link></p>
</div>
);
}