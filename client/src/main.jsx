// client/src/main.jsx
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
import About from "./pages/About.jsx";
import Why from "./pages/why.jsx";
import Contact from "./pages/Contact.jsx";
import Savings from "./pages/Savings.jsx";
import Funds from "./pages/Funds.jsx";
import HomeLoan from "./pages/HomeLoan.jsx";
import Services from "./pages/Services.jsx";
import Loans from "./pages/Loans.jsx";  
import WhoWeAre from "./pages/WhoWeAre.jsx"; 
import FAQ from "./pages/FAQ.jsx";   
import BusinessBanking from "./pages/BusinessBanking.jsx";
import MobileBanking from "./pages/MobileBanking.jsx";
import InvestmentServices from "./pages/InvestmentServices.jsx";
import Blog from "./pages/Blog.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import TermsAndConditions from "./pages/Terms&Conditions.jsx";
import AccountVerification from "./pages/AccountVerification.jsx";
import TwoFactorVerification from "./pages/TwoFactorVerification.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import DashboardNotifications from "./pages/DashboardNotifications.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,           // ← This contains Navbar + Footer
    children: [
      { index: true, element: <Landing /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "account-verification", element: <AccountVerification /> },
      { path: "two-factor-verification", element: <TwoFactorVerification /> },

      // All public pages
      { path: "about", element: <About /> },
      { path: "why-us", element: <Why /> },
      { path: "contact", element: <Contact /> },
      { path: "savings", element: <Savings /> },
      { path: "funds", element: <Funds /> },
      { path: "home-loan", element: <HomeLoan /> },
      { path: "services", element: <Services /> },
      { path: "loans", element: <Loans /> },
      { path: "who-we-are", element: <WhoWeAre /> },
      { path: "faq", element: <FAQ /> },
      { path: "business-banking", element: <BusinessBanking /> },
      { path: "mobile-banking", element: <MobileBanking /> },
      { path: "investment-services", element: <InvestmentServices /> },
      { path: "blog", element: <Blog /> },
      { path: "privacy", element: <PrivacyPolicy /> },
      { path: "terms", element: <TermsAndConditions /> },
    ],
  },

  // PROTECTED DASHBOARD ROUTE (Outside App → No Navbar/Footer)
  {
    path: "dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },

  { 
  path: "dashboard/notifications", 
  element: (
    <ProtectedRoute>
      <DashboardNotifications />
    </ProtectedRoute>
  ) 
}

]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);