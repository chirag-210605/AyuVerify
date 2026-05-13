import React, { useState } from "react";

export default function FarmerDashboard() {
  const [batches, setBatches] = useState([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [totalPremiums, setTotalPremiums] = useState(12450); // Simulated income in INR
  const sustainabilityScore = 88;

  // Feature 1: RSA-2048 Signing & Geo-Commitment
  const handleNewHarvest = () => {
    const newBatch = {
      id: `BTCH-${Math.floor(Math.random() * 9000) + 1000}`,
      herb: "Ashwagandha",
      timestamp: new Date().toLocaleTimeString(),
      gps: "12.9716° N, 77.5946° E", // Bound GPS coordinates
      status: "Locally Signed",
      hash: "7f83b2...sha256", // SHA-256 Provenance Bundle
      sig: "rsa_2048_pk_...882f" // Cryptographic Signature
    };
    setBatches([newBatch, ...batches]);
    alert("Harvest data locally secured with RSA-2048 signature.");
  };

  // Feature 2: 2G SMS Synchronization
  const triggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setBatches(prev => prev.map(b => ({ ...b, status: "Cloud Verified" })));
      setIsSyncing(false);
      setTotalPremiums(prev => prev + 450); // Simulate earned premium update
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 max-w-2xl mx-auto space-y-6">
      
      {/* 1. Identity & Sustainability Header */}
      <header className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Bhoomi's Farm</h1>
          <p className="text-[10px] font-mono text-blue-500 uppercase tracking-tighter">ID: 0x72f...3a1c</p>
        </div>
        <div className="text-right">
          <div className="inline-block px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-[9px] font-black mb-1">
            1.2x MULTIPLIER
          </div>
          <div className="flex items-baseline justify-end gap-1">
            <span className="text-3xl font-black text-slate-900">{sustainabilityScore}</span>
            <span className="text-slate-400 font-bold text-sm">/100</span>
          </div>
        </div>
      </header>

      {/* 2. Earnings Tracker (Economic Impact) */}
      <section className="bg-slate-900 p-6 rounded-3xl text-white relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Premiums Earned</p>
          <p className="text-4xl font-black mt-1">₹{totalPremiums.toLocaleString()}</p>
          <div className="mt-4 h-1.5 w-full bg-slate-800 rounded-full">
            <div className="h-full bg-green-500 rounded-full" style={{ width: '25%' }}></div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">Target: ₹50,000 extra per year</p>
        </div>
        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
      </section>

      {/* 3. Primary Action Hub */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={handleNewHarvest}
          className="bg-white border-2 border-slate-200 p-6 rounded-3xl shadow-sm flex flex-col items-center gap-3 hover:border-green-500 transition-all active:scale-95"
        >
          <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-2xl">🌿</div>
          <span className="font-bold text-slate-700 text-sm">Log Harvest</span>
        </button>
        
        <button 
          onClick={triggerSync}
          disabled={isSyncing}
          className="bg-white border-2 border-slate-200 p-6 rounded-3xl shadow-sm flex flex-col items-center gap-3 hover:border-blue-500 transition-all active:scale-95 disabled:opacity-50"
        >
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl">
            {isSyncing ? "📡" : "🔄"}
          </div>
          <span className="font-bold text-slate-700 text-sm">
            {isSyncing ? "Syncing..." : "Cloud Sync"}
          </span>
        </button>
      </div>

      {/* 4. Batch Traceability Feed */}
      <section className="space-y-4">
        <div className="flex justify-between items-center px-2">
          <h3 className="font-bold text-slate-400 text-xs uppercase tracking-widest">Provenance Bundles</h3>
          <span className="text-[10px] text-slate-400">{batches.length} Batches</span>
        </div>
        
        {batches.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-400 text-sm">No harvests logged yet.</p>
          </div>
        ) : (
          batches.map(batch => (
            <div key={batch.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center">
              <div>
                <p className="font-bold text-slate-900">{batch.herb}</p>
                <p className="text-[10px] text-slate-400 mb-2">{batch.id} • {batch.timestamp}</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                  <p className="text-[9px] font-mono text-blue-600 font-bold">{batch.gps}</p>
                </div>
              </div>
              <div className={`px-4 py-1.5 rounded-full text-[9px] font-black tracking-tighter ${
                batch.status === "Cloud Verified" 
                ? "bg-green-500 text-white shadow-md shadow-green-200" 
                : "bg-amber-100 text-amber-700 border border-amber-200"
              }`}>
                {batch.status.toUpperCase()}
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}