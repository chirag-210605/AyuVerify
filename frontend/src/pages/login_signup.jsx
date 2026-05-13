import React, { useState } from "react";

const ROLES = [
  { id: "farmer", label: "👩‍🌾 Farmer", color: "#22C55E" },
  { id: "lab", label: "🔬 Lab", color: "#3B82F6" },
  { id: "admin", label: "🔐 Admin", color: "#A855F7" },
  { id: "manufacturer", label: "🏭 Manufacturer", color: "#F97316" }
];

// Demo credentials for testing
const DEMO_CREDENTIALS = {
  farmer: { username: "farmer1", password: "password123", fullName: "Demo Farmer" },
  lab: { username: "lab1", password: "password123", fullName: "Demo Lab" },
  admin: { username: "admin1", password: "password123", fullName: "Demo Admin" },
  manufacturer: { username: "mfg1", password: "password123", fullName: "Demo Manufacturer" }
};

export default function Auth({ type = "manufacturer", onNavigate }) {
  const [isLogin, setIsLogin] = useState(true);
  const [selectedRole, setSelectedRole] = useState("farmer");
  
  // 1. Add form state to track inputs
  const [form, setForm] = useState({
    fullName: "",
    username: "",
    password: "",
    mobile: ""
  });

  const roleConfig = ROLES.find(r => r.id === selectedRole);
  const accentColor = roleConfig?.color || "#22C55E";

  const getRoleDescription = () => {
    switch(selectedRole) {
      case "farmer":
        return "Access the secure cryptographic traceability network.";
      case "lab":
        return "Verify batches and sustainability metrics.";
      case "admin":
        return "Manage system and verify all portals.";
      case "manufacturer":
        return "Manage product traceability and verify supply chain authenticity.";
      default:
        return "";
    }
  };

  const getPlaceholder = () => {
    switch(selectedRole) {
      case "farmer":
        return "e.g. 903558XXXX";
      case "lab":
        return "e.g. LAB-12345";
      case "admin":
        return "e.g. ADMIN-001";
      case "manufacturer":
        return "e.g. MFG-12345";
      default:
        return "";
    }
  };

  const getLabel = () => {
    switch(selectedRole) {
      case "farmer":
        return "Farmer ID / Mobile";
      case "lab":
        return "Lab License Number";
      case "admin":
        return "Admin ID";
      case "manufacturer":
        return "Manufacturer ID / Email";
      default:
        return "ID";
    }
  };

  // 2. Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // 3. Add the handleAuth function here
  const handleAuth = async () => {
    // Demo authentication - check demo credentials first
    const demoUser = DEMO_CREDENTIALS[selectedRole];
    
    // Determine target page based on role
    const getTargetPage = (role) => {
      return role === "farmer" ? "farmer-portal" : role;
    };
    
    if (isLogin) {
      // Check against demo credentials
      if (form.username === demoUser.username && form.password === demoUser.password) {
        alert(`✅ Demo login successful as ${selectedRole}!\nUsername: ${demoUser.username}\nPassword: ${demoUser.password}`);
        onNavigate(getTargetPage(selectedRole), selectedRole, demoUser.fullName);
        return;
      }
    } else {
      // For registration, use demo credentials
      alert(`✅ Demo registration successful as ${selectedRole}!\n\nYou can now login with:\nUsername: ${demoUser.username}\nPassword: ${demoUser.password}`);
      // Clear form and switch to login mode
      setForm({ fullName: "", username: "", password: "", mobile: "" });
      setIsLogin(true);
      return;
    }

    // If not demo credentials, try backend API
    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/register";
    
    try {
      const response = await fetch(`http://localhost:8080${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          username: form.username,
          password: form.password,
          role: selectedRole.toUpperCase(), 
          mobileNumber: form.mobile
        }),
      });

      if (response.ok) {
        const userData = await response.json();
        const userFullName = userData.fullName || form.fullName || demoUser.fullName;
        onNavigate(getTargetPage(selectedRole), selectedRole, userFullName); 
      } else {
        alert("Authentication Failed. Please check your credentials.\n\nDemo credentials:\nUsername: " + demoUser.username + "\nPassword: " + demoUser.password);
      }
    } catch (error) {
      console.error("Error connecting to backend:", error);
      alert("Server connection error. Try demo credentials:\nUsername: " + demoUser.username + "\nPassword: " + demoUser.password);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
      <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl max-w-md w-full">
        {/* Role Toggle Buttons */}
        <div className="flex gap-2 mb-8 flex-wrap justify-center">
          {ROLES.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                selectedRole === role.id
                  ? "text-white shadow-lg"
                  : "text-slate-600 bg-slate-100 hover:bg-slate-200"
              }`}
              style={{
                backgroundColor: selectedRole === role.id ? role.color : undefined
              }}
            >
              {role.label}
            </button>
          ))}
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">
            {isLogin ? `${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Login` : "Create Account"}
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed">
            {getRoleDescription()}
          </p>
          
          {isLogin && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-[10px] font-bold text-blue-700 mb-2">🔓 DEMO CREDENTIALS</p>
              <p className="text-[10px] text-blue-600">
                <strong>Username:</strong> {DEMO_CREDENTIALS[selectedRole].username}
              </p>
              <p className="text-[10px] text-blue-600">
                <strong>Password:</strong> {DEMO_CREDENTIALS[selectedRole].password}
              </p>
            </div>
          )}
        </div>

        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
              <input 
                name="fullName"
                type="text" 
                value={form.fullName}
                onChange={handleChange}
                className="w-full border-2 border-slate-100 focus:border-slate-300 rounded-xl px-4 py-3 text-sm outline-none transition-all"
                placeholder="John Doe"
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              {getLabel()}
            </label>
            <input 
              name="username"
              type="text" 
              value={form.username}
              onChange={handleChange}
              className="w-full border-2 border-slate-100 focus:border-slate-300 rounded-xl px-4 py-3 text-sm outline-none transition-all"
              placeholder={getPlaceholder()}
            />
          </div>

          {!isLogin && (
             <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mobile Number</label>
              <input 
                name="mobile"
                type="text" 
                value={form.mobile}
                onChange={handleChange}
                className="w-full border-2 border-slate-100 focus:border-slate-300 rounded-xl px-4 py-3 text-sm outline-none transition-all"
                placeholder="Required for 2G Sync"
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Password / Key</label>
            <input 
              name="password"
              type="password" 
              value={form.password}
              onChange={handleChange}
              className="w-full border-2 border-slate-100 focus:border-slate-300 rounded-xl px-4 py-3 text-sm outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            onClick={handleAuth} // 4. Call handleAuth here
            className="w-full py-4 rounded-xl font-bold text-sm text-white mt-4 shadow-lg transition-transform active:scale-95"
            style={{ backgroundColor: accentColor }}
          >
            {isLogin ? "Sign In" : "Register"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Log In"}
          </button>
        </div>
      </div>
    </div>
  );
}