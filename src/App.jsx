/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import Navbar    from "./components/Navbar";
import Landing   from "./pages/Landing";
import Scan      from "./pages/Scan";
import Farmer    from "./pages/Farmer";
import Dashboard from "./pages/Dashboard";
import About     from "./pages/About";

export default function App() {
  // Tracks which page is currently visible
  const [page, setPage] = useState("landing");

  // Called by Navbar and any button that needs to change page
  const navigate = (targetPage) => {
    setPage(targetPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Returns the correct page component based on state
  const renderPage = () => {
    switch (page) {
      case "landing":   return <Landing   onNavigate={navigate} />;
      case "scan":      return <Scan />;
      case "farmer":    return <Farmer />;
      case "dashboard": return <Dashboard />;
      case "about":     return <About />;
      default:          return <Landing   onNavigate={navigate} />;
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* Top navigation bar — always visible */}
      <Navbar current={page} onNavigate={navigate} />

      {/* Page content renders here */}
      <main>{renderPage()}</main>
    </div>
  );
}