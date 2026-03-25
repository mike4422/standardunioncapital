import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./styles/tailwind.css";
import App from "./App.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Admin from "./pages/Admin.jsx";


const router = createBrowserRouter([
{
path: "/",
element: <App />,
children: [
{ index: true, element: <Landing /> },
{ path: "login", element: <Login /> },
{ path: "signup", element: <Signup /> },
{ path: "dashboard", element: <Dashboard /> },
{ path: "admin", element: <Admin /> },
],
},
]);


ReactDOM.createRoot(document.getElementById("root")).render(
<React.StrictMode>
<RouterProvider router={router} />
</React.StrictMode>
);