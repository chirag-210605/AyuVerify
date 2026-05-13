import { useState, useRef } from "react";
import { PRODUCTS } from "../data/products";

const QUICK_IDS = [
  "AYU-2024-0042",
  "AYU-2024-0107",
  "AYU-2024-0191",
  "AYU-2024-0055",
];

export default function Scan() {
  const [inputId, setInputId]   = useState("");
  const [result,  setResult]    = useState(null);   // null | "loading" | object
  const barRef = useRef(null);

  const handleVerify = () => {
    if (!inputId.trim()) return;
    setResult("loading");

    setTimeout(() => {
      const key  = inputId.trim().toUpperCase();
      const data = PRODUCTS[key] || null;
      setResult(data === null ? "not_found" : data);

      // animate bar after render
      if (data && data.score) {
        setTimeout(() => {
          if (barRef.current) barRef.current.style.width = data.score + "%";
        }, 100);
      }
    }, 1200);
  };

  const scoreColor = (s) =>
    s > 70 ? "#22C55E" : s > 40 ? "#F59E0B" : "#EF4444";

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      {/* Page header */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-2">QR Scan Verification</h2>
        <p className="text-slate-500">
          Enter a product ID to verify authenticity and view traceability data
        </p>
      </div>

      {/* Input card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-md">
        {/* Label */}
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
          Product ID
        </p>

        {/* Input + Button */}
        <div className="flex gap-3 mb-6">
          <input
            value={inputId}
            onChange={(e) => setInputId(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleVerify()}
            placeholder="e.g. AYU-2024-0042"
            className="flex-1 border-2 border-slate-200 focus:border-green-400 rounded-xl px-4 py-3 text-sm outline-none transition-colors duration-200"
          />
          <button
            onClick={handleVerify}
            className="px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
            style={{ background: "#22C55E", color: "#0F172A" }}
          >
            Verify →
          </button>
        </div>

        {/* Quick chips */}
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
          Quick Test IDs
        </p>
        <div className="flex flex-wrap gap-2">
          {QUICK_IDS.map((id) => (
            <button
              key={id}
              onClick={() => setInputId(id)}
              className="text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-200 text-slate-500 hover:border-green-400 hover:text-green-600 hover:bg-green-50 transition-all duration-150"
            >
              {id}
            </button>
          ))}
        </div>

        {/* ── Result ── */}
        {result === "loading" && (
          <div className="mt-8 text-center text-slate-400 text-sm py-8 animate-fade-up">
            Verifying on blockchain
            <span className="blink">.</span>
            <span className="blink-2">.</span>
            <span className="blink-3">.</span>
          </div>
        )}

        {result === "not_found" && (
          <div className="mt-8 animate-fade-up rounded-xl overflow-hidden border border-slate-200">
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ backgroundColor: "#0F172A" }}
            >
              <span className="text-white font-bold">Product Not Found</span>
              <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                NOT REGISTERED
              </span>
            </div>
            <div className="p-5 bg-slate-50 text-slate-500 text-sm">
              No blockchain record found for ID{" "}
              <strong className="text-slate-700">{inputId}</strong>. This
              product may be unregistered or use a counterfeit label.
            </div>
          </div>
        )}

        {result && result !== "loading" && result !== "not_found" && (
          <div className="mt-8 animate-fade-up rounded-xl overflow-hidden border border-slate-200">
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-4 flex-wrap gap-2"
              style={{ backgroundColor: "#0F172A" }}
            >
              <div>
                <span className="text-white font-bold">{result.name}</span>
                <span className="text-slate-400 text-sm italic ml-2">
                  {result.latin}
                </span>
              </div>
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full ${
                  result.auth
                    ? "bg-green-400 text-green-900"
                    : "bg-red-500 text-white"
                }`}
              >
                {result.auth ? "✓ AUTHENTIC" : "⚠ SUSPICIOUS"}
              </span>
            </div>

            {/* Body */}
            <div className="p-5 bg-slate-50">
              <div className="grid grid-cols-2 gap-4 mb-4">
                {[
                  { label: "Origin",           val: "📍 " + result.origin },
                  { label: "Registered Farmer", val: "👤 " + result.farmer },
                  { label: "Harvest Date",      val: "📅 " + result.date },
                  { label: "Blockchain Hash",   val: result.hash, mono: true },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-0.5">
                      {item.label}
                    </p>
                    <p
                      className={`font-semibold text-sm ${
                        item.mono ? "font-mono text-slate-400" : ""
                      }`}
                    >
                      {item.val}
                    </p>
                  </div>
                ))}
              </div>

              {/* Score bar */}
              <div className="border-t border-slate-200 pt-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-bold">Sustainability Score</span>
                  <span
                    className="font-extrabold text-base"
                    style={{ color: scoreColor(result.score) }}
                  >
                    {result.score}/100
                  </span>
                </div>
                <div className="bg-slate-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    ref={barRef}
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: "0%",
                      background: scoreColor(result.score),
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}