const PAGES = [
  { id: "landing",   label: "Home" },
  { id: "scan",      label: "Scan" },
  { id: "farmer",    label: "Upload" },
  { id: "dashboard", label: "Dashboard" },
  { id: "about",     label: "About" },
];

export default function Navbar({ current, onNavigate }) {
  return (
    <nav
      style={{ backgroundColor: "#0F172A" }}
      className="sticky top-0 z-50 flex items-center justify-between px-6 h-16 shadow-lg"
    >
      {/* Logo */}
      <button
        onClick={() => onNavigate("landing")}
        className="flex items-center gap-2 text-white font-bold text-lg"
      >
        <span className="pulse-dot w-2.5 h-2.5 rounded-full bg-green-400 inline-block" />
        AyuVerify
      </button>

      {/* Links */}
      <div className="flex gap-1">
        {PAGES.map((p) => (
          <button
            key={p.id}
            onClick={() => onNavigate(p.id)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
              current === p.id
                ? "text-green-400 bg-white/10"
                : "text-slate-400 hover:text-white hover:bg-white/10"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </nav>
  );
}