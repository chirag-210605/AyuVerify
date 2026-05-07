import { MONTHLY_STATS, RECENT_SCANS, MAP_DOTS } from "../data/products";

const KPIS = [
  { icon: "🌿", bg: "#F0FDF4", val: "12,847", label: "Total Verified Products", change: "↑ 18.3% this month", up: true },
  { icon: "⚠",  bg: "#FEF2F2", val: "3.2%",   label: "Fraud Detection Rate",   change: "↓ 0.8% improved",    up: false },
  { icon: "⭐", bg: "#EFF6FF", val: "78.4",   label: "Avg Sustainability Score",change: "↑ 4.1 pts",          up: true },
  { icon: "👩‍🌾", bg: "#F5F3FF", val: "2,381",  label: "Registered Farmers",     change: "↑ 231 new",          up: true },
];

const MAX_VAL = Math.max(...MONTHLY_STATS.map((s) => s.count));

export default function Dashboard() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-2">Supply Chain Dashboard</h2>
        <p className="text-slate-500">Real-time analytics across the AyuVerify network</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {KPIS.map((k) => (
          <div
            key={k.label}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4"
              style={{ backgroundColor: k.bg }}
            >
              {k.icon}
            </div>
            <p
              className="text-3xl font-bold mb-1"
              style={{ fontFamily: "'Playfair Display',serif" }}
            >
              {k.val}
            </p>
            <p className="text-slate-500 text-sm mb-2">{k.label}</p>
            <span
              className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full ${
                k.up
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {k.change}
            </span>
          </div>
        ))}
      </div>

      {/* Chart + Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-5">
        {/* Bar chart */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold mb-5">Monthly Verified Batches</h3>
          <div className="flex items-end gap-3 h-40">
            {MONTHLY_STATS.map((m, i) => {
              const pct = (m.count / MAX_VAL) * 100;
              const isLast = i === MONTHLY_STATS.length - 1;
              return (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs text-slate-400 font-semibold">{m.count}</span>
                  <div
                    className="w-full rounded-t-lg transition-all duration-500"
                    style={{
                      height: `${pct}%`,
                      backgroundColor: isLast ? "#22C55E" : "#BBF7D0",
                      minHeight: "4px",
                    }}
                  />
                  <span className="text-xs text-slate-400 font-semibold">{m.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold mb-4">Recent Verifications</h3>
          <div className="flex flex-col gap-2">
            {RECENT_SCANS.map((r) => (
              <div
                key={r.id}
                className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100"
              >
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: r.auth ? "#22C55E" : "#EF4444" }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{r.name}</p>
                  <p className="text-xs text-slate-400">{r.id}</p>
                </div>
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex-shrink-0 ${
                    r.auth
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {r.auth ? "Authentic" : "Suspicious"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Origin map */}
      <div
        className="rounded-2xl p-6 shadow-sm"
        style={{ backgroundColor: "#0F172A" }}
      >
        <h3 className="text-white font-bold mb-5">Origin Clusters (India)</h3>
        <div
          className="relative w-full rounded-xl overflow-hidden"
          style={{
            aspectRatio: "2 / 1",
            background: "rgba(255,255,255,0.05)",
          }}
        >
          {MAP_DOTS.map((d, i) => (
            <div
              key={i}
              className="absolute"
              style={{ top: d.top, left: d.left, transform: "translate(-50%,-50%)" }}
            >
              {/* Ripple ring */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: d.color,
                  opacity: 0.35,
                  animation: `ripple 2s ${d.delay} infinite`,
                  margin: "-6px",
                }}
              />
              <div
                className="w-3 h-3 rounded-full relative z-10"
                style={{ backgroundColor: d.color }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}