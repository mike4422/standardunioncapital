import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../store/auth";


export default function Login() {
const [email, setEmail] = useState("alice@bank.dev");
const [password, setPassword] = useState("User@123");
const [error, setError] = useState("");
const { login } = useAuth();
const nav = useNavigate();


const submit = async (e) => {
e.preventDefault();
try {
await login(email, password);
nav("/dashboard");
} catch (e) {
const msg = e?.response?.data?.message;
setError(msg === "Invalid credentials" ? "Incorrect email or password" : "Login failed");
}
};


return (
<div className="max-w-md mx-auto px-4 py-12">
<h1 className="text-2xl font-semibold text-dark mb-4">Sign in</h1>
{error && <div className="bg-red-50 text-red-700 p-2 rounded mb-3">{error}</div>}
<form onSubmit={submit} className="space-y-3">
<div>
<label className="label">Email</label>
<input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
</div>
<div>
<label className="label">Password</label>
<input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
</div>
<button className="btn-primary w-full">Sign in</button>
</form>
<p className="text-sm mt-3">No account? <Link to="/signup" className="text-primary">Create one</Link></p>
</div>
);
}