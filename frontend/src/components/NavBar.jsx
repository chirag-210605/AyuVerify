// const PAGES = [
//   { id: "landing",   label: "Home" },
//   { id: "scan",      label: "Scan" },
//   { id: "farmer",    label: "Upload" },
//   { id: "dashboard", label: "Dashboard" },
//   { id: "about",     label: "About" },
// ];

// export default function Navbar({ current, onNavigate }) {
//   return (
//     <nav
//       style={{ backgroundColor: "#0F172A" }}
//       className="sticky top-0 z-50 flex items-center justify-between px-6 h-16 shadow-lg"
//     >
//       {/* Logo */}
//       <button
//         onClick={() => onNavigate("landing")}
//         className="flex items-center gap-2 text-white font-bold text-lg"
//       >
//         <span className="pulse-dot w-2.5 h-2.5 rounded-full bg-green-400 inline-block" />
//         AyuVerify
//       </button>

//       {/* Links */}
//       <div className="flex gap-1">
//         {PAGES.map((p) => (
//           <button
//             key={p.id}
//             onClick={() => onNavigate(p.id)}
//             className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
//               current === p.id
//                 ? "text-green-400 bg-white/10"
//                 : "text-slate-400 hover:text-white hover:bg-white/10"
//             }`}
//           >
//             {p.label}
//           </button>
//         ))}
//       </div>
//     </nav>
//   );
// }






/* eslint-disable react/prop-types */
import React, { useState } from "react";

const PAGES = [];

const ROLE_COLORS = {
  farmer: "bg-green-500",
  lab: "bg-blue-500",
  admin: "bg-purple-500",
  manufacturer: "bg-orange-500"
};

const ROLE_LABELS = {
  farmer: "👩‍🌾 Farmer",
  lab: "🔬 Lab",
  admin: "🔐 Admin",
  manufacturer: "🏭 Manufacturer"
};

export default function Navbar({ current, onNavigate, userRole, userName, onLogout }) {
  const isLoggedIn = userRole && userName;

  return (
    <nav
      style={{ backgroundColor: "#0F172A" }}
      className="sticky top-0 z-50 flex items-center justify-between px-6 h-16 shadow-lg border-b border-white/5"
    >
      {/* Logo */}
      <button
        onClick={() => onNavigate("landing")}
        className="flex items-center gap-2 text-white font-bold text-lg"
      >
        <span className="pulse-dot w-2.5 h-2.5 rounded-full bg-green-400 inline-block" />
        AyuVerify
      </button>

      {/* Main Navigation Links */}
      <div className="hidden md:flex gap-1">
        {/* Navigation links removed as they exist in page body */}
      </div>

      {/* Auth Section */}
      <div className="ml-auto flex items-center gap-3">
        <div className="h-6 w-px bg-slate-700 mx-2 hidden sm:block" />
        
        {isLoggedIn ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-lg border border-slate-700">
              <div className={`w-2 h-2 rounded-full ${ROLE_COLORS[userRole]}`}></div>
              <span className="text-slate-300 text-xs font-medium">{userName}</span>
              <span className="text-slate-500 text-[10px] uppercase tracking-tighter ml-1">{ROLE_LABELS[userRole]}</span>
            </div>
            <button
              onClick={onLogout}
              className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200"
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => onNavigate("farmer-login")}
            className="px-4 py-2 bg-green-500 hover:bg-green-400 text-slate-900 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200"
          >
            Sign In / Register
          </button>
        )}
      </div>
    </nav>
  );
}