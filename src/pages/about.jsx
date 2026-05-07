const SECTIONS = [
  {
    icon: "⚠",
    bg: "#FEF2F2",
    title: "The Problem: Adulteration in Ayurvedic Supply Chains",
    body: "India's Ayurvedic industry is valued at ₹30,000 crore, yet 30–40% of medicinal plant batches are estimated to be adulterated or misidentified at some point in the supply chain. Morphologically similar species are substituted, heavy metals are found in unregulated batches, and geographic origin is falsified to command premium prices. This erodes patient safety and farmer livelihoods.",
    pills: ["₹30,000 cr market at risk", "~40% adulteration rate", "3,000+ medicinal species"],
  },
  {
    icon: "⛓",
    bg: "#EFF6FF",
    title: "Blockchain Traceability",
    body: "AyuVerify records every custody transfer — from farmer harvest to processor to distributor to pharmacy — on an immutable distributed ledger. Each transaction is cryptographically signed, timestamped, and linked to GPS coordinates. Smart contracts automatically flag anomalies in transit time, temperature, or quantity discrepancies. The hash of each batch is encoded in a QR code printed at origin.",
    pills: ["Hyperledger Fabric", "SHA-256 hashing", "IPFS storage", "Smart contracts"],
  },
  {
    icon: "🔬",
    bg: "#F0FDF4",
    title: "AI-Based Plant Identification",
    body: "A convolutional neural network (EfficientNet-B4 architecture) trained on 50,000+ images across 312 medicinal species achieves 94.7% top-1 accuracy in field conditions. The model runs on a lightweight edge device at the farm gate, allowing offline identification. It outputs a confidence score alongside the blockchain record, enabling auditors to flag low-confidence batches for physical lab verification.",
    pills: ["EfficientNet-B4", "TensorFlow Lite", "Edge inference", "94.7% accuracy"],
  },
  {
    icon: "📐",
    bg: "#F5F3FF",
    title: "System Architecture",
    body: "The system is a three-layer stack: (1) Edge layer — farmer's Android app + IoT sensor captures plant images and environmental metadata. (2) Middleware — REST API + IPFS node packages and uploads immutable batch records. (3) Consumer layer — any QR scanner resolves the on-chain record and renders a provenance certificate. No single point of failure. All data is verifiable without trusting AyuVerify as an intermediary.",
    pills: ["React Native app", "Node.js API", "IPFS + Blockchain", "Open standard"],
  },
];

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      {/* Hero block */}
      <div
        className="rounded-2xl px-10 py-14 text-center mb-8"
        style={{ backgroundColor: "#0F172A" }}
      >
        <h2
          className="text-3xl font-bold text-white mb-3"
          style={{ fontFamily: "'Playfair Display',serif" }}
        >
          About AyuVerify
        </h2>
        <p className="text-slate-400 leading-relaxed max-w-lg mx-auto text-sm">
          A research initiative combining cryptographic blockchain traceability
          with AI-based plant identification to restore trust in India's
          Ayurvedic supply chain.
        </p>
      </div>

      {/* Sections */}
      <div className="flex flex-col gap-5">
        {SECTIONS.map((s) => (
          <div
            key={s.title}
            className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm flex gap-5 items-start"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ backgroundColor: s.bg }}
            >
              {s.icon}
            </div>
            <div>
              <h3 className="font-bold text-base mb-2">{s.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-3">{s.body}</p>
              <div className="flex flex-wrap gap-2">
                {s.pills.map((p) => (
                  <span
                    key={p}
                    className="text-xs font-semibold px-3 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-500"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}