import { useState } from "react";
import { PLANT_TYPES, STATES } from "../data/products";

export default function Farmer() {
  const [form, setForm] = useState({
    name: "", plant: "", village: "", state: "",
    date: "", qty: "",
  });
  const [fileName, setFileName] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleFile = (e) => {
    if (e.target.files[0]) setFileName(e.target.files[0].name);
  };

  const handleSubmit = () => {
    if (!form.name || !form.plant) {
      alert("Please fill in at least Farmer Name and Plant Type.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1600);
  };

  const inp =
    "w-full border-2 border-slate-200 focus:border-green-400 rounded-xl px-4 py-3 text-sm outline-none transition-colors duration-200 bg-white";

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <div className="mb-10">
        <h2 className="text-3xl font-bold mb-2">Farmer Data Upload</h2>
        <p className="text-slate-500">
          Register medicinal plant batches for blockchain-based traceability
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-md">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Farmer Name
            </label>
            <input
              className={inp}
              placeholder="e.g. Rajesh Patel"
              value={form.name}
              onChange={set("name")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Plant Type
            </label>
            <select className={inp} value={form.plant} onChange={set("plant")}>
              <option value="">Select plant...</option>
              {PLANT_TYPES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Village / Town
            </label>
            <input
              className={inp}
              placeholder="e.g. Nashik"
              value={form.village}
              onChange={set("village")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
              State
            </label>
            <select className={inp} value={form.state} onChange={set("state")}>
              <option value="">Select state...</option>
              {STATES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Harvest Date
            </label>
            <input
              type="date"
              className={inp}
              value={form.date}
              onChange={set("date")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Batch Quantity (kg)
            </label>
            <input
              type="number"
              className={inp}
              placeholder="e.g. 250"
              value={form.qty}
              onChange={set("qty")}
            />
          </div>

          <div className="col-span-full flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Upload Plant Image
            </label>
            <label
              htmlFor="img-upload"
              className="border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center cursor-pointer transition-all duration-200 hover:border-green-400 hover:bg-green-50"
            >
              <div className="text-4xl mb-2">{fileName ? "✅" : "📷"}</div>
              {fileName ? (
                <>
                  <p className="font-semibold text-sm text-slate-700">{fileName}</p>
                  <p className="text-green-600 text-xs mt-1">Image ready for upload</p>
                </>
              ) : (
                <>
                  <p className="text-sm text-slate-500">
                    <span className="font-semibold text-green-600">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-slate-400 mt-1">PNG, JPG up to 10MB</p>
                </>
              )}
            </label>
            <input
              id="img-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFile}
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full mt-6 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60"
          style={{ background: "#22C55E", color: "#0F172A" }}
        >
          {loading ? "Processing..." : "Submit to Blockchain Registry"}
        </button>

        {submitted && (
          <div className="animate-fade-up mt-5 flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-5 py-4">
            <div className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center text-white text-base flex-shrink-0">
              checkmark
            </div>
            <div>
              <p className="font-bold text-green-800 text-sm">Batch registered successfully!</p>
              <p className="text-green-700 text-xs mt-0.5">
                Blockchain hash: <code className="font-mono">0x7f3c...a9b2</code> . Block #48,291
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
