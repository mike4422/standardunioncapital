import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { useEffect } from "react";
import { useAuth } from "./store/auth.js";


export default function App() {
const { token, user, fetchMe } = useAuth();
const nav = useNavigate();
const loc = useLocation();


useEffect(() => {
(async () => {
if (token && !user && loc.pathname !== "/login" && loc.pathname !== "/signup") {
try { await fetchMe(); } catch { /* ignore */ }
}
})();
}, [token]);


return (
<div className="min-h-screen flex flex-col bg-light">
<Navbar />
<main className="flex-1">
<Outlet />
</main>
<Footer />
</div>
);
}