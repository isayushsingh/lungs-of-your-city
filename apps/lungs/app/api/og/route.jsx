import { ImageResponse } from "next/og";
import cities from "../../../data/cities.json";

export const runtime = "edge";

const BY_NAME = Object.fromEntries(cities.map((c) => [c.city, c]));
const cigsPerYear = (pm) => Math.round((pm / 22) * 365);
const yearsLost = (pm) => Math.max(0, ((pm - 5) / 10) * 0.98);

const lerp = (a, b, t) => a + (b - a) * t;
const mix = (c1, c2, t) => {
  const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const [r1, g1, b1] = p(c1), [r2, g2, b2] = p(c2);
  return `rgb(${Math.round(lerp(r1, r2, t))},${Math.round(lerp(g1, g2, t))},${Math.round(lerp(b1, b2, t))})`;
};

// simplified lungs for the share card: tissue color + fill level encode severity
function LungGraphic({ pm }) {
  const t = Math.min(pm / 110, 1);
  const tissue = mix("#f3c9bf", "#9a9694", t);
  const fillH = 190 * t;
  return (
    <svg width="230" height="255" viewBox="0 0 280 310">
      <defs>
        <clipPath id="lobes">
          <path d="M 128 62 C 124 46, 100 44, 84 62 C 70 82, 48 130, 46 200 C 44 240, 60 282, 92 286 C 116 289, 132 268, 133 236 C 135 180, 133 104, 128 62 Z" />
          <path d="M 152 62 C 156 46, 180 44, 196 62 C 210 82, 232 130, 234 200 C 236 240, 220 282, 188 286 C 164 289, 148 268, 147 236 C 145 180, 147 104, 152 62 Z" />
        </clipPath>
      </defs>
      <path d="M 128 62 C 124 46, 100 44, 84 62 C 70 82, 48 130, 46 200 C 44 240, 60 282, 92 286 C 116 289, 132 268, 133 236 C 135 180, 133 104, 128 62 Z" fill={tissue} stroke="#2b2b2b" strokeWidth="2" />
      <path d="M 152 62 C 156 46, 180 44, 196 62 C 210 82, 232 130, 234 200 C 236 240, 220 282, 188 286 C 164 289, 148 268, 147 236 C 145 180, 147 104, 152 62 Z" fill={tissue} stroke="#2b2b2b" strokeWidth="2" />
      <rect x="0" y={288 - fillH} width="280" height={fillH + 10} fill="#1b1b1b" opacity="0.92" clipPath="url(#lobes)" />
      <rect x="132" y="8" width="16" height="58" rx="8" fill="#e8e3e0" stroke="#2b2b2b" strokeWidth="2" />
      <path d="M 140 64 C 140 72, 132 76, 126 82 M 140 64 C 140 72, 148 76, 154 82" fill="none" stroke="#2b2b2b" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function Panel({ name }) {
  const c = BY_NAME[name];
  const cigs = cigsPerYear(c.pm25);
  const lost = yearsLost(c.pm25);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 420 }}>
      <div style={{ fontSize: 34, fontWeight: 700 }}>{name}</div>
      <LungGraphic pm={c.pm25} />
      <div style={{ fontSize: 56, fontWeight: 700, marginTop: 6 }}>
        {cigs.toLocaleString()}
      </div>
      <div style={{ fontSize: 22, color: "#666" }}>
        {lost >= 0.5 ? `cigarettes a year · −${lost.toFixed(1)} yrs of life` : "cigarettes a year · air takes nothing"}
      </div>
    </div>
  );
}

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const a = BY_NAME[searchParams.get("a")] ? searchParams.get("a") : "Reykjavík";
  const b = BY_NAME[searchParams.get("b")] ? searchParams.get("b") : "Delhi";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", background: "#fff", color: "#111",
          display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", fontFamily: "monospace",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 14, marginBottom: 10 }}>
          LUNGS OF YOUR CITY
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Panel name={a} />
          <div style={{ fontSize: 28, color: "#999" }}>vs</div>
          <Panel name={b} />
        </div>
        <div style={{ fontSize: 20, color: "#aaa", marginTop: 14 }}>
          one year of breathing, nothing else
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
