/* ------------------------------------------------------------------
   DATA
   Composite civic-performance ratings, synthesised for this visualisation
   from several public/crowdsourced sources — NOT an official score, see
   the methodology panel. LIV/ECO/SUS/SAF blend a MoHUA EoLI 2020 anchor
   with real per-city Numbeo Quality-of-Life indices (2025) and the Dun &
   Bradstreet City Vitality Index (Q1 2025, nightlight-based economic
   ranking), plus the IFC/NIUA/MoHUA "Liveability in Indian Cities" (UOF,
   2024) report and the NITI Aayog SDG Urban Index where cited by name.
   Cities without direct Numbeo/CVI/MPI coverage have some or all of
   LIV/ECO/SUS/CLN/GOV/SAF estimated from same-state/tier peers — flagged
   in each city's `note`. CLN and GOV always come from Swachh Survekshan
   2024–25 and MPI 2020 where a specific rank is known.

   ECO  Economic Ability   — CVI 2025 rank + Numbeo Purchasing Power + EoLI
   LIV  Quality of Life    — Numbeo Health Care Index + EoLI QoL pillar
   SUS  Sustainability     — Numbeo Pollution Index (inverted) + EoLI
   CLN  Cleanliness        — Swachh Survekshan 2024–25
   GOV  Municipal Governance — Municipal Performance Index 2020 / SDG Urban Index
   SAF  Safety             — Numbeo Safety Index (2025), city-level
   ------------------------------------------------------------------ */

export const WEIGHTS = { LIV: 0.25, ECO: 0.15, SUS: 0.15, CLN: 0.15, GOV: 0.15, SAF: 0.15 };

export const STATE_ABBR = {
  "Gujarat": "GJ",
  "Maharashtra": "MH",
  "Madhya Pradesh": "MP",
  "Karnataka": "KA",
  "Tamil Nadu": "TN",
  "Telangana": "TG",
  "NCT of Delhi": "DL",
  "West Bengal": "WB",
  "Rajasthan": "RJ",
  "Kerala": "KL",
  "Uttar Pradesh": "UP",
  "Haryana": "HR",
  "Chandigarh": "CH",
  "Andhra Pradesh": "AP",
  "Bihar": "BR",
  "Himachal Pradesh": "HP",
  "Goa": "GA",
  "Jharkhand": "JH",
  "Assam": "AS",
  "Chhattisgarh": "CG",
  "Punjab": "PB",
  "Uttarakhand": "UK",
  "Puducherry": "PY",
};

export const RAW_CITIES = [
  {
    city: "Surat", state: "Gujarat", slug: "surat",
    stats: { ECO: 67, LIV: 66, SUS: 45, CLN: 96, GOV: 92, SAF: 64 },
    note: "CVI 2025 emerging-city rank 15 (D&B) · Swachh Survekshan '24–25 rank 2 · LIV/ECO/SUS/SAF estimated (no Numbeo coverage)",
  },
  {
    city: "Pune", state: "Maharashtra", slug: "pune",
    stats: { ECO: 81, LIV: 74, SUS: 64, CLN: 62, GOV: 60, SAF: 59 },
    note: "Numbeo QoL #2 in India (156.9) · CVI 2025 metro rank 1 (D&B)",
  },
  {
    city: "Indore", state: "Madhya Pradesh", slug: "indore",
    stats: { ECO: 50, LIV: 64, SUS: 48, CLN: 99, GOV: 96, SAF: 62 },
    note: "Swachh Survekshan champion, 8 consecutive editions · MPI 2020 rank 1 · LIV/ECO/SUS/SAF estimated (no Numbeo/CVI coverage)",
  },
  {
    city: "Navi Mumbai", state: "Maharashtra", slug: "navi-mumbai",
    stats: { ECO: 61, LIV: 71, SUS: 49, CLN: 90, GOV: 60, SAF: 62 },
    note: "UOF Liveability 2024 top quartile · Swachh Survekshan '24–25 rank 3 · LIV/ECO/SUS/SAF estimated (no Numbeo/CVI coverage)",
  },
  {
    city: "Bengaluru", state: "Karnataka", slug: "bengaluru",
    stats: { ECO: 75, LIV: 72, SUS: 43, CLN: 55, GOV: 58, SAF: 46 },
    note: "CVI 2025 metro rank 3 (D&B) · Numbeo Pollution Index 82.5 (high)",
  },
  {
    city: "Ahmedabad", state: "Gujarat", slug: "ahmedabad",
    stats: { ECO: 51, LIV: 71, SUS: 50, CLN: 78, GOV: 68, SAF: 68 },
    note: "Numbeo Safety Index highest among Indian metros (68.4) · CVI 2025 metro rank 5 (D&B)",
  },
  {
    city: "Chennai", state: "Tamil Nadu", slug: "chennai",
    stats: { ECO: 62, LIV: 72, SUS: 46, CLN: 60, GOV: 58, SAF: 60 },
    note: "Numbeo Health Care Index highest among metros (69.8) · CVI 2025 metro rank 4, climbed 2 (D&B)",
  },
  {
    city: "Hyderabad", state: "Telangana", slug: "hyderabad",
    stats: { ECO: 66, LIV: 68, SUS: 44, CLN: 58, GOV: 56, SAF: 57 },
    note: "Numbeo QoL #1 in India (169.1) · CVI 2025 metro rank 6, climbed 2 (D&B)",
  },
  {
    city: "Mumbai", state: "Maharashtra", slug: "mumbai",
    stats: { ECO: 64, LIV: 68, SUS: 40, CLN: 50, GOV: 55, SAF: 56 },
    note: "CVI 2025 metro rank 2, size rank 1 (D&B) · Numbeo Pollution Index 83.3 (high)",
  },
  {
    city: "Delhi", state: "NCT of Delhi", slug: "delhi",
    stats: { ECO: 40, LIV: 67, SUS: 34, CLN: 48, GOV: 52, SAF: 41 },
    note: "Numbeo Safety Index lowest among metros (40.9) · CVI 2025 metro rank 8 (D&B)",
  },
  {
    city: "Kolkata", state: "West Bengal", slug: "kolkata",
    stats: { ECO: 36, LIV: 61, SUS: 40, CLN: 45, GOV: 50, SAF: 53 },
    note: "CVI 2025 metro rank 7 (D&B) · Numbeo Safety Index 53.1",
  },
  {
    city: "Jaipur", state: "Rajasthan", slug: "jaipur",
    stats: { ECO: 42, LIV: 71, SUS: 49, CLN: 55, GOV: 54, SAF: 64 },
    note: "Numbeo QoL data (2025): Health Care 72.9, Safety 64.3 · ECO/CLN/GOV estimated",
  },
  {
    city: "Coimbatore", state: "Tamil Nadu", slug: "coimbatore",
    stats: { ECO: 49, LIV: 68, SUS: 63, CLN: 70, GOV: 60, SAF: 62 },
    note: "Liveability UOF 2024 Sustainability-domain frontrunner (74.58) · Numbeo QoL data (2025) · ECO/CLN/GOV estimated",
  },
  {
    city: "Thiruvananthapuram", state: "Kerala", slug: "thiruvananthapuram",
    stats: { ECO: 32, LIV: 67, SUS: 54, CLN: 65, GOV: 68, SAF: 61 },
    note: "NITI Aayog SDG Urban Index 72.36 (cited in Liveability UOF 2024) · Numbeo QoL data (2025) · LIV/ECO/CLN estimated",
  },
  {
    city: "Noida", state: "Uttar Pradesh", slug: "noida",
    stats: { ECO: 69, LIV: 65, SUS: 31, CLN: 55, GOV: 52, SAF: 44 },
    note: "Numbeo QoL data (2025): Purchasing Power 122.4, Pollution Index 91.1 (high) · CLN/GOV estimated",
  },
  {
    city: "Gurugram", state: "Haryana", slug: "gurugram",
    stats: { ECO: 61, LIV: 64, SUS: 31, CLN: 58, GOV: 55, SAF: 46 },
    note: "Numbeo QoL data (2025): Pollution Index 90.8 (high) · CLN/GOV estimated",
  },
  {
    city: "Mangalore", state: "Karnataka", slug: "mangalore",
    stats: { ECO: 38, LIV: 64, SUS: 53, CLN: 62, GOV: 56, SAF: 74 },
    note: "Numbeo Safety Index highest of any tracked Indian city (74.4) · ECO/CLN/GOV estimated",
  },
  {
    city: "Nagpur", state: "Maharashtra", slug: "nagpur",
    stats: { ECO: 67, LIV: 63, SUS: 52, CLN: 60, GOV: 58, SAF: 60 },
    note: "Liveability UOF 2024: highest Economic Ability score among Million+ cities (67.21) · LIV/SUS/CLN/GOV/SAF estimated",
  },
  {
    city: "Bhopal", state: "Madhya Pradesh", slug: "bhopal",
    stats: { ECO: 48, LIV: 62, SUS: 50, CLN: 65, GOV: 85, SAF: 55 },
    note: "MPI 2020 rank 3 (Million+), MoHUA · LIV/ECO/SUS/CLN/SAF estimated",
  },
  {
    city: "Vadodara", state: "Gujarat", slug: "vadodara",
    stats: { ECO: 52, LIV: 68, SUS: 55, CLN: 70, GOV: 62, SAF: 63 },
    note: "EoLI 2020 rank 8 (Million+), MoHUA · ECO/SUS/CLN/GOV/SAF estimated",
  },
  {
    city: "Kochi", state: "Kerala", slug: "kochi",
    stats: { ECO: 55, LIV: 68, SUS: 60, CLN: 62, GOV: 70, SAF: 62 },
    note: "NITI Aayog SDG Urban Index >70 (cited in Liveability UOF 2024) · LIV/ECO/SUS/CLN/SAF estimated",
  },
  {
    city: "Chandigarh", state: "Chandigarh", slug: "chandigarh",
    stats: { ECO: 58, LIV: 72, SUS: 65, CLN: 75, GOV: 71, SAF: 66 },
    note: "NITI Aayog SDG Urban Index 72.36 · Liveability UOF 2024 Sustainability-domain frontrunner (67.92) · LIV/ECO/CLN/SAF estimated",
  },
  {
    city: "Visakhapatnam", state: "Andhra Pradesh", slug: "visakhapatnam",
    stats: { ECO: 50, LIV: 63, SUS: 55, CLN: 68, GOV: 55, SAF: 60 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer coastal Million+ cities",
  },
  {
    city: "Patna", state: "Bihar", slug: "patna",
    stats: { ECO: 38, LIV: 52, SUS: 42, CLN: 40, GOV: 45, SAF: 48 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer Million+ cities",
  },
  {
    city: "Vijayawada", state: "Andhra Pradesh", slug: "vijayawada",
    stats: { ECO: 48, LIV: 60, SUS: 52, CLN: 88, GOV: 55, SAF: 58 },
    note: "Swachh Survekshan '24–25 Super Swachh League · LIV/ECO/SUS/GOV/SAF estimated",
  },
  {
    city: "Mysuru", state: "Karnataka", slug: "mysuru",
    stats: { ECO: 45, LIV: 65, SUS: 58, CLN: 80, GOV: 58, SAF: 65 },
    note: "Historically strong Swachh Survekshan performer · LIV/ECO/SUS/GOV/SAF estimated",
  },
  {
    city: "Shimla", state: "Himachal Pradesh", slug: "shimla",
    stats: { ECO: 35, LIV: 70, SUS: 68, CLN: 65, GOV: 78, SAF: 68 },
    note: "NITI Aayog SDG Urban Index 75.5, highest nationally · LIV/ECO/SUS/CLN/SAF estimated",
  },
  {
    city: "Panaji", state: "Goa", slug: "panaji",
    stats: { ECO: 48, LIV: 68, SUS: 60, CLN: 62, GOV: 71, SAF: 64 },
    note: "NITI Aayog SDG Urban Index >70 (with Kochi, Pune) · LIV/ECO/SUS/CLN/SAF estimated",
  },
  {
    city: "Thane", state: "Maharashtra", slug: "thane",
    stats: { ECO: 55, LIV: 70, SUS: 50, CLN: 72, GOV: 58, SAF: 58 },
    note: "Liveability UOF 2024 top quartile, Housing & Shelter sector frontrunner · ECO/SUS/GOV/SAF estimated",
  },
  {
    city: "Madurai", state: "Tamil Nadu", slug: "madurai",
    stats: { ECO: 45, LIV: 68, SUS: 55, CLN: 70, GOV: 58, SAF: 62 },
    note: "Liveability UOF 2024 top quartile · ECO/SUS/CLN/GOV/SAF estimated",
  },
  {
    city: "Erode", state: "Tamil Nadu", slug: "erode",
    stats: { ECO: 59, LIV: 60, SUS: 64, CLN: 62, GOV: 55, SAF: 60 },
    note: "Liveability UOF 2024: Sustainability-domain runner-up (68.02), second-highest Economic Ability score (59.11) · LIV/CLN/GOV/SAF estimated",
  },
  {
    city: "Ulhasnagar", state: "Maharashtra", slug: "ulhasnagar",
    stats: { ECO: 57, LIV: 52, SUS: 45, CLN: 48, GOV: 48, SAF: 52 },
    note: "Liveability UOF 2024: third-highest Economic Ability score among Million+ cities (57.22) · LIV/SUS/CLN/GOV/SAF estimated",
  },
  {
    city: "Dhanbad", state: "Jharkhand", slug: "dhanbad",
    stats: { ECO: 42, LIV: 45, SUS: 32, CLN: 38, GOV: 38, SAF: 45 },
    note: "NITI Aayog SDG Urban Index among the lowest nationally · LIV/ECO/SUS/CLN/SAF estimated",
  },
  {
    city: "Meerut", state: "Uttar Pradesh", slug: "meerut",
    stats: { ECO: 44, LIV: 48, SUS: 36, CLN: 42, GOV: 40, SAF: 46 },
    note: "NITI Aayog SDG Urban Index among the lowest nationally · LIV/ECO/SUS/CLN/SAF estimated",
  },
  {
    city: "Kota", state: "Rajasthan", slug: "kota",
    stats: { ECO: 44, LIV: 50, SUS: 48, CLN: 42, GOV: 48, SAF: 55 },
    note: "Liveability UOF 2024 Housing & Shelter sector bottom performer (Million+ category) · LIV/ECO/SUS/GOV/SAF estimated",
  },
  {
    city: "Lucknow", state: "Uttar Pradesh", slug: "lucknow",
    stats: { ECO: 50, LIV: 60, SUS: 45, CLN: 58, GOV: 58, SAF: 54 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer state-capital cities",
  },
  {
    city: "Kanpur", state: "Uttar Pradesh", slug: "kanpur",
    stats: { ECO: 45, LIV: 50, SUS: 38, CLN: 45, GOV: 48, SAF: 48 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer industrial Million+ cities",
  },
  {
    city: "Ranchi", state: "Jharkhand", slug: "ranchi",
    stats: { ECO: 44, LIV: 55, SUS: 50, CLN: 52, GOV: 50, SAF: 55 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer state-capital cities",
  },
  {
    city: "Guwahati", state: "Assam", slug: "guwahati",
    stats: { ECO: 48, LIV: 58, SUS: 52, CLN: 55, GOV: 54, SAF: 58 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer regional-hub cities",
  },
  {
    city: "Raipur", state: "Chhattisgarh", slug: "raipur",
    stats: { ECO: 48, LIV: 56, SUS: 46, CLN: 58, GOV: 55, SAF: 56 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer state-capital cities",
  },
  {
    city: "Amritsar", state: "Punjab", slug: "amritsar",
    stats: { ECO: 46, LIV: 60, SUS: 48, CLN: 58, GOV: 52, SAF: 58 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer heritage-tourism cities",
  },
  {
    city: "Faridabad", state: "Haryana", slug: "faridabad",
    stats: { ECO: 52, LIV: 55, SUS: 32, CLN: 48, GOV: 48, SAF: 48 },
    note: "No direct Numbeo/CVI/MPI coverage · NCR satellite city, estimated from peer NCR cities (high pollution burden expected)",
  },
  {
    city: "Jodhpur", state: "Rajasthan", slug: "jodhpur",
    stats: { ECO: 44, LIV: 58, SUS: 50, CLN: 56, GOV: 52, SAF: 60 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer heritage-tourism cities",
  },
  {
    city: "Dehradun", state: "Uttarakhand", slug: "dehradun",
    stats: { ECO: 46, LIV: 64, SUS: 58, CLN: 58, GOV: 56, SAF: 62 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer hill-state capital cities",
  },
  {
    city: "Puducherry", state: "Puducherry", slug: "puducherry",
    stats: { ECO: 42, LIV: 64, SUS: 58, CLN: 62, GOV: 58, SAF: 62 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer small coastal Union Territory cities",
  },
  {
    city: "Tiruchirappalli", state: "Tamil Nadu", slug: "tiruchirappalli",
    stats: { ECO: 44, LIV: 58, SUS: 54, CLN: 64, GOV: 56, SAF: 60 },
    note: "No direct Numbeo/CVI/MPI coverage · Tamil Nadu cities are generally strong Swachh Survekshan performers, estimated from peers",
  },
  {
    city: "Agra", state: "Uttar Pradesh", slug: "agra",
    stats: { ECO: 44, LIV: 54, SUS: 38, CLN: 48, GOV: 48, SAF: 52 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer heritage-tourism cities",
  },
  {
    city: "Varanasi", state: "Uttar Pradesh", slug: "varanasi",
    stats: { ECO: 42, LIV: 56, SUS: 40, CLN: 50, GOV: 52, SAF: 54 },
    note: "No direct Numbeo/CVI/MPI coverage · all six values estimated from peer heritage-tourism cities",
  },
  {
    city: "Rajkot", state: "Gujarat", slug: "rajkot",
    stats: { ECO: 50, LIV: 62, SUS: 52, CLN: 72, GOV: 64, SAF: 64 },
    note: "No direct Numbeo/CVI/MPI coverage · Gujarat cities are generally strong Swachh Survekshan/MPI performers, estimated from peers",
  },
];

export function overallOf(stats) {
  let o = 0;
  for (const k in WEIGHTS) o += WEIGHTS[k] * stats[k];
  return Math.round(o);
}

/* ------------------------------------------------------------------
   TIERS — five FUT-style foils, rendered from the supplied PNG art in
   /public/images (1200×1677, same aspect as the 300×420 card). Text
   colour matches the label colour already baked into each image (dark
   on bronze/silver/gold, white on the richer gold-rare/blue foils).
   Thresholds are set so the current dataset spans all five.
   ------------------------------------------------------------------ */

export const TIERS = {
  ULTIMATE: {
    key: "ULTIMATE", name: "Ultimate", min: 70,
    image: "/images/blue tier.webp", fg: "#ffffff", accent: "#4a8fe0",
  },
  PRESTIGE: {
    key: "PRESTIGE", name: "Special Gold", min: 65,
    image: "/images/gold rare tier.webp", fg: "#ffffff", accent: "#e08a1f",
  },
  GOLD: {
    key: "GOLD", name: "Gold", min: 60,
    image: "/images/gold tier.webp", fg: "#2b2107", accent: "#c9a13a",
  },
  SILVER: {
    key: "SILVER", name: "Silver", min: 55,
    image: "/images/silver tier.webp", fg: "#20242b", accent: "#9aa3ab",
  },
  BRONZE: {
    key: "BRONZE", name: "Bronze", min: 0,
    image: "/images/bronze tier.webp", fg: "#2b1706", accent: "#c9884a",
  },
};

export function tierOf(ovr) {
  if (ovr >= TIERS.ULTIMATE.min) return TIERS.ULTIMATE;
  if (ovr >= TIERS.PRESTIGE.min) return TIERS.PRESTIGE;
  if (ovr >= TIERS.GOLD.min) return TIERS.GOLD;
  if (ovr >= TIERS.SILVER.min) return TIERS.SILVER;
  return TIERS.BRONZE;
}

export const CITIES = RAW_CITIES
  .map((c) => {
    const overall = overallOf(c.stats);
    return { ...c, overall, tier: tierOf(overall) };
  })
  .sort((a, b) => b.overall - a.overall);

/* Stat label x-centres (% of card width), measured from the baked-in
   LIV/ECO/SUS/CLN/GOV/SAF row in the source PNGs. */
export const STAT_ORDER = ["LIV", "ECO", "SUS", "CLN", "GOV", "SAF"];
export const STAT_X = { LIV: 19.6, ECO: 31.8, SUS: 44.0, CLN: 56.1, GOV: 68.4, SAF: 80.5 };

export const STAT_LABELS = {
  ECO: "Economic Ability",
  LIV: "Quality of Life",
  SUS: "Sustainability",
  CLN: "Cleanliness",
  GOV: "Governance",
  SAF: "Safety",
};
