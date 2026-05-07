export const PRODUCTS = {
  "AYU-2024-0042": {
    name: "Ashwagandha",
    latin: "Withania somnifera",
    origin: "Mandsaur, Madhya Pradesh",
    farmer: "Ravi Sharma",
    date: "12 Mar 2024",
    score: 91,
    auth: true,
    hash: "0x4a2f...c831",
  },
  "AYU-2024-0107": {
    name: "Brahmi",
    latin: "Bacopa monnieri",
    origin: "Thanjavur, Tamil Nadu",
    farmer: "Meena Rajan",
    date: "28 Feb 2024",
    score: 87,
    auth: true,
    hash: "0x9d1e...f204",
  },
  "AYU-2024-0191": {
    name: "Wild Ginger (Adulterated)",
    latin: "Zingiber zerumbet",
    origin: "Unknown",
    farmer: "Unregistered",
    date: "04 Apr 2024",
    score: 12,
    auth: false,
    hash: "0x2c8b...a791",
  },
  "AYU-2024-0055": {
    name: "Tulsi",
    latin: "Ocimum tenuiflorum",
    origin: "Vrindavan, Uttar Pradesh",
    farmer: "Sunita Devi",
    date: "19 Mar 2024",
    score: 96,
    auth: true,
    hash: "0x6f4d...e118",
  },
};

export const RECENT_SCANS = [
  { name: "Ashwagandha batch", id: "AYU-2024-0042", auth: true },
  { name: "Neem leaves",       id: "AYU-2024-0099", auth: true },
  { name: "Unknown herb",      id: "AYU-2024-0191", auth: false },
  { name: "Tulsi concentrate", id: "AYU-2024-0055", auth: true },
  { name: "Shatavari root",    id: "AYU-2024-0078", auth: true },
];

export const MONTHLY_STATS = [
  { month: "Jul", count: 340 },
  { month: "Aug", count: 410 },
  { month: "Sep", count: 388 },
  { month: "Oct", count: 520 },
  { month: "Nov", count: 475 },
  { month: "Dec", count: 610 },
];

export const MAP_DOTS = [
  { top: "18%", left: "22%", color: "#22C55E", delay: "0s" },
  { top: "35%", left: "28%", color: "#22C55E", delay: "0.3s" },
  { top: "55%", left: "55%", color: "#22C55E", delay: "0.6s" },
  { top: "45%", left: "38%", color: "#22C55E", delay: "0.1s" },
  { top: "70%", left: "62%", color: "#EF4444", delay: "0.9s" },
  { top: "28%", left: "62%", color: "#22C55E", delay: "0.4s" },
  { top: "60%", left: "30%", color: "#22C55E", delay: "0.7s" },
  { top: "22%", left: "48%", color: "#22C55E", delay: "0.2s" },
  { top: "80%", left: "48%", color: "#EF4444", delay: "1.1s" },
];

export const PLANT_TYPES = [
  "Ashwagandha (Withania somnifera)",
  "Tulsi (Ocimum tenuiflorum)",
  "Brahmi (Bacopa monnieri)",
  "Neem (Azadirachta indica)",
  "Shatavari (Asparagus racemosus)",
  "Giloy (Tinospora cordifolia)",
  "Turmeric (Curcuma longa)",
];

export const STATES = [
  "Maharashtra",
  "Rajasthan",
  "Uttarakhand",
  "Kerala",
  "Madhya Pradesh",
  "Gujarat",
  "Himachal Pradesh",
];