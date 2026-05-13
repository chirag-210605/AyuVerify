const FEATURES = [
  {
    icon: "🔍",
    title: "AI-Based Plant ID",
    desc: "Deep learning models trained on 50,000+ plant images identify medicinal herbs with 94.7% accuracy at point of harvest.",
  },
  {
    icon: "⛓",
    title: "Blockchain Ledger",
    desc: "Every transaction from farm to pharmacy is immutably recorded. Tamper-proof provenance tracking across the supply chain.",
  },
  {
    icon: "📱",
    title: "QR Traceability",
    desc: "Consumers scan a QR code to view complete origin data, sustainability score, and authenticity certificate instantly.",
  },
  {
    icon: "🌱",
    title: "Sustainability Scoring",
    desc: "Farms are rated 0–100 on ethical sourcing, biodiversity impact, and sustainable harvesting practices.",
  },
];

export default function Landing({ onNavigate }) {
  return (
    <div>
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden text-center px-6 py-20"
        style={{
          background: "linear-gradient(135deg,#0F172A 0%,#1E3A5F 100%)",
        }}
      >
        {/* Glow blob */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 60% 40%,rgba(34,197,94,0.12) 0%,transparent 60%)",
          }}
        />

        {/* Badge */}
        <div className="relative z-10 inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border text-green-400 text-xs font-semibold tracking-widest uppercase"
          style={{ background: "rgba(34,197,94,0.12)", borderColor: "rgba(34,197,94,0.35)" }}>
          <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
          Blockchain + AI Powered
        </div>

        {/* Heading */}
        <h1
          className="relative z-10 text-4xl md:text-6xl font-bold text-white leading-tight mb-5"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Ensuring Authenticity in
          <br />
          <span className="text-green-400">Herbal Supply Chains</span>
        </h1>

        <p className="relative z-10 text-slate-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          AyuVerify uses cryptographic traceability and AI-based plant
          identification to combat adulteration in Ayurvedic medicinal plants.
        </p>

        <div className="relative z-10 flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => onNavigate("scan")}
            className="px-7 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: "#22C55E",
              color: "#0F172A",
              boxShadow: "0 8px 24px rgba(34,197,94,0)",
            }}
            onMouseEnter={(e) =>
              (e.target.style.boxShadow = "0 8px 24px rgba(34,197,94,0.35)")
            }
            onMouseLeave={(e) =>
              (e.target.style.boxShadow = "0 8px 24px rgba(34,197,94,0)")
            }
          >
            ⬡ Scan Product
          </button>
          <button
            onClick={() => onNavigate("dashboard")}
            className="px-7 py-3.5 rounded-xl font-semibold text-sm text-white border border-white/30 hover:bg-white/10 hover:border-white/60 transition-all duration-200"
            style={{ background: "transparent" }}
          >
            View Dashboard →
          </button>
        </div>

        {/* Chain illustration */}
        <div className="relative z-10 mt-16 max-w-2xl mx-auto">
          <svg viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg" className="w-full">
            {/* connecting lines */}
            {[[110,195],[245,315],[365,440]].map(([x1,x2],i) => (
              <line key={i} x1={x1} y1="100" x2={x2} y2="100"
                stroke="#22C55E" strokeWidth="2" strokeDasharray="6,4" opacity="0.6"/>
            ))}
            {/* nodes */}
            {[
              { cx: 60,  icon: "🌿", top: "FARMER",    sub: "Origin" },
              { cx: 220, icon: "🔬", top: "AI VERIFY", sub: "Plant ID" },
              { cx: 340, icon: "⛓",  top: "BLOCKCHAIN",sub: "Ledger" },
              { cx: 490, icon: "✅", top: "CONSUMER",  sub: "Verified" },
            ].map((n) => (
              <g key={n.cx} transform={`translate(${n.cx},100)`}>
                <circle r="46" fill="rgba(34,197,94,0.1)" stroke="#22C55E" strokeWidth="1.5"/>
                <text x="0" y="-10" textAnchor="middle" fontSize="22">{n.icon}</text>
                <text x="0" y="10" textAnchor="middle" fill="white" fontSize="8" fontWeight="700">{n.top}</text>
                <text x="0" y="22" textAnchor="middle" fill="#94A3B8" fontSize="8">{n.sub}</text>
              </g>
            ))}
          </svg>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">How AyuVerify Works</h2>
          <p className="text-slate-500">A three-layer verification system built for medicinal plant supply chains</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-white border border-slate-200 rounded-2xl p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:border-green-400 cursor-default"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{ background: "rgba(34,197,94,0.1)" }}>
                {f.icon}
              </div>
              <h3 className="font-bold mb-2">{f.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ backgroundColor: "#0F172A" }} className="py-12 px-6">
        <div className="max-w-3xl mx-auto grid grid-cols-3 divide-x divide-slate-700 text-center">
          {[
            { val: "12,847", label: "Products Verified" },
            { val: "94.7%",  label: "AI Accuracy" },
            { val: "3.2%",   label: "Fraud Detected" },
          ].map((s) => (
            <div key={s.label} className="py-6">
              <p className="text-4xl font-bold text-green-400"
                style={{ fontFamily: "'Playfair Display',serif" }}>{s.val}</p>
              <p className="text-slate-400 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}