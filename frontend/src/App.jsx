/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import Navbar    from "./components/NavBar";
import Landing   from "./pages/Landing";
import Scan      from "./pages/Scan";
import Farmer    from "./pages/farmer"; // Original Farmer page
import Dashboard from "./pages/Dashboard";
import Login_signup from "./pages/login_signup"; 
import FarmerDashboard from "./pages/farmer_dashboard"; // The new simulated portal

export default function App() {
  // Single source of truth for navigation
  const [page, setPage] = useState("landing");
  const [userRole, setUserRole] = useState(null);
  const [userName, setUserName] = useState(null);

  const navigate = (targetPage, role = null, name = null) => {
    setPage(targetPage);
    if (role) setUserRole(role.toLowerCase());
    if (name) setUserName(name);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const logout = () => {
    setPage("landing");
    setUserRole(null);
    setUserName(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (page) {
      case "landing":      return <Landing onNavigate={navigate} />;
      case "scan":         return <Scan />;
      case "dashboard":    return <Dashboard />;
      
      // Authentication Routes
      case "login": 
        return <Login_signup onNavigate={(role) => navigate("farmer-portal", role)} />;
      
      case "farmer-login":
        return <Login_signup type="farmer" onNavigate={navigate} />;
      
      case "lab-login":
        return <Login_signup type="lab" onNavigate={navigate} />;
      
      case "admin-login":
        return <Login_signup type="admin" onNavigate={navigate} />;
      
      case "manufacturer-login":
        return <Login_signup type="manufacturer" onNavigate={navigate} />;
      
      // Role-specific Portals
      case "farmer": 
        return <Farmer />;
      
      case "lab":
        return <Dashboard />; // Placeholder for lab portal
      
      case "admin":
        return <Dashboard />; // Placeholder for admin portal
      
      case "manufacturer":
        return <Dashboard />; // Placeholder for manufacturer portal
      
      // Feature: Simulated Farmer Portal
      case "farmer-portal": 
        return <FarmerDashboard />;
      
      default:             return <Landing onNavigate={navigate} />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#F8FAFC", fontFamily: "'DM Sans', sans-serif" }}>
      <Navbar current={page} onNavigate={navigate} userRole={userRole} userName={userName} onLogout={logout} />
      <main>{renderPage()}</main>
    </div>
  );
}