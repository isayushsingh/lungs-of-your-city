"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import CITIES from "../data/cities.json";

// ─── LUNGS OF YOUR CITY ─────────────────────────────────────────
// Annual PM2.5 drives everything (live AQI would misstate annual
// exposure). Sources: WHO/IQAir annual means, UN WPP life
// expectancy, Berkeley Earth + AQLI for the two conversions.

const BY_NAME = Object.fromEntries(CITIES.map((c) => [c.city, c]));
const NAMES = CITIES.map((c) => c.city);

const cigsPerYear = (pm) => Math.round((pm / 22) * 365); // Berkeley Earth
const yearsLost = (pm) => Math.max(0, ((pm - 5) / 10) * 0.98); // AQLI
const MAX_LIFE = 90;

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const lerp = (a, b, t) => a + (b - a) * t;
const mix = (c1, c2, t) => {
  const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const [r1, g1, b1] = p(c1), [r2, g2, b2] = p(c2);
  return `rgb(${Math.round(lerp(r1, r2, t))},${Math.round(lerp(g1, g2, t))},${Math.round(lerp(b1, b2, t))})`;
};

export default function LungsApp({ initialLeft, initialRight }) {
  const [left, setLeft] = useState(initialLeft);
  const [right, setRight] = useState(initialRight);
  const [copied, setCopied] = useState(false);
  const dlg = useRef(null);

  // keep URL in sync so every state is shareable
  useEffect(() => {
    const url = `?a=${encodeURIComponent(left)}&b=${encodeURIComponent(right)}`;
    window.history.replaceState(null, "", url);
  }, [left, right]);

  const share = async () => {
    const url = window.location.href;
    const text = `${left} vs ${right} — one year of breathing.`;
    if (navigator.share) {
      try { await navigator.share({ title: "Lungs of Your City", text, url }); } catch {}
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", padding: "40px 12px 60px",
      }}
    >
      <h1 style={{ letterSpacing: "0.35em", fontSize: 14, fontWeight: 400 }}>
        LUNGS&nbsp;OF&nbsp;YOUR&nbsp;CITY
      </h1>

      <div style={{ display: "flex", gap: 20, marginTop: 32, flexWrap: "wrap", justifyContent: "center" }}>
        <LungPanel city={left} onChange={setLeft} />
        <LungPanel city={right} onChange={setRight} />
      </div>

      <div style={{ fontSize: 12, color: "#aaa", marginTop: 48, textAlign: "center", lineHeight: 1.8 }}>
        one year of breathing · 22 µg/m³ PM2.5 ≈ 1 cigarette/day
        <br />
        <button className="sources-btn" onClick={() => dlg.current?.showModal()}>
          sources &amp; method
        </button>
      </div>

      <dialog ref={dlg} className="sources" onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}>
        <h2>SOURCES &amp; METHOD</h2>
        <p>
          <b>Air quality</b> — annual mean PM2.5 per city, compiled from the{" "}
          <a href="https://www.who.int/data/gho/data/themes/air-pollution/who-air-quality-database" target="_blank" rel="noreferrer">WHO Ambient Air Quality Database</a>{" "}
          and the <a href="https://www.iqair.com/world-air-quality-report" target="_blank" rel="noreferrer">IQAir World Air Quality Report</a>.
        </p>
        <p>
          <b>Cigarette equivalence</b> — 22 µg/m³ of PM2.5 ≈ 1 cigarette/day{" "}
          (<a href="https://berkeleyearth.org/air-pollution-and-cigarette-equivalence/" target="_blank" rel="noreferrer">Berkeley Earth</a>).
        </p>
        <p>
          <b>Life expectancy impact</b> — ~0.98 years lost per 10 µg/m³ above the WHO guideline of 5 µg/m³{" "}
          (<a href="https://aqli.epic.uchicago.edu/" target="_blank" rel="noreferrer">AQLI, University of Chicago</a>).
        </p>
        <p>
          <b>Average lifespans</b> — national life expectancy at birth,{" "}
          <a href="https://population.un.org/wpp/" target="_blank" rel="noreferrer">UN World Population Prospects</a>.
        </p>
        <small>
          Honest limitation: these are annual city-wide averages. Your personal
          exposure varies with season, neighbourhood, and time spent outdoors.
          This is a visualization of scale, not a medical measurement.
        </small>
      </dialog>
    </main>
  );
}

function CitySearch({ city, onChange }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const box = useRef(null);

  const matches = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? NAMES.filter((n) => n.toLowerCase().includes(s)) : NAMES;
  }, [q]);

  useEffect(() => {
    const close = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const pick = (name) => { onChange(name); setQ(""); setOpen(false); };

  return (
    <div className="citybox" ref={box} style={{ position: "relative" }}>
      <input
        value={open ? q : city}
        placeholder="type a city…"
        onFocus={() => { setOpen(true); setQ(""); setHi(0); }}
        onChange={(e) => { setQ(e.target.value); setHi(0); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setHi((h) => Math.min(h + 1, matches.length - 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); }
          if (e.key === "Enter" && matches[hi]) pick(matches[hi]);
          if (e.key === "Escape") setOpen(false);
        }}
        aria-label="Search for a city"
      />
      {open && matches.length > 0 && (
        <ul role="listbox">
          {matches.map((n, i) => (
            <li key={n} className={i === hi ? "hi" : ""} onMouseEnter={() => setHi(i)} onClick={() => pick(n)}>
              {n} <span>{BY_NAME[n].pm25} µg/m³</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function LungPanel({ city, onChange }) {
  const { pm25: pm, life, country } = BY_NAME[city];
  const target = Math.min(pm / 110, 1);
  const cigs = cigsPerYear(pm);
  const lost = yearsLost(pm);

  const [frac, setFrac] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setFrac(target), 60);
    return () => clearTimeout(t);
  }, [target]);

  return (
    <div style={{ width: 280 }}>
      <CitySearch city={city} onChange={onChange} />
      <LungsSvg frac={frac} seed={pm * 13 + city.length} />

      <div
        style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          borderTop: "1.5px solid #111", borderBottom: "1.5px solid #111",
          marginTop: 6, textAlign: "center",
        }}
      >
        {[["day", cigs / 365], ["week", cigs / 52], ["month", cigs / 12], ["year", cigs]].map(([label, n], i) => (
          <div key={label} style={{ padding: "10px 2px", borderLeft: i ? "1px dashed #ccc" : "none" }}>
            <div style={{ fontSize: label === "year" ? 26 : 22, fontWeight: 700, lineHeight: 1.2 }}>
              {n >= 100 ? Math.round(n).toLocaleString() : n < 10 ? n.toFixed(1) : Math.round(n)}
            </div>
            <div style={{ fontSize: 11, color: "#777", letterSpacing: "0.1em" }}>🚬/{label}</div>
          </div>
        ))}
      </div>

      <LifeBar life={life} lost={lost} country={country} />
    </div>
  );
}

function LifeBar({ life, lost, country }) {
  const kept = life - lost;
  const fullPct = (life / MAX_LIFE) * 100;
  const lostPct = (lost / life) * 100;
  return (
    <div style={{ marginTop: 50 }}>
      <div style={{ position: "relative", height: 18 }}>
        <div style={{ position: "absolute", inset: 0, borderBottom: "1px dashed #ddd" }} />
        <div
          className="lifebar"
          style={{
            position: "absolute", top: 0, bottom: 0, left: 0,
            width: `${fullPct}%`, border: "1.5px solid #111",
            background: "#fff", overflow: "hidden",
          }}
          aria-label={`Life expectancy in ${country}: ${life} years, minus ${lost.toFixed(1)} to air pollution`}
        >
          <div
            className="lifebar-cut"
            style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: `${lostPct}%`, background: "#1b1b1b" }}
          />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginTop: 7 }}>
        <span style={{ color: "#888" }}>avg. {life} yrs · {country}</span>
        <span style={{ fontWeight: lost >= 0.5 ? 700 : 400, color: lost >= 0.5 ? "#111" : "#888" }}>
          {lost >= 0.05 ? `air leaves you ${kept.toFixed(1)}` : "air takes nothing"}
        </span>
      </div>
    </div>
  );
}

function LungsSvg({ frac, seed }) {
  const W = 280, H = 310;
  const TOP = 42, BASE = 288;
  const surfaceShift = (1 - frac) * (BASE - TOP);

  const tissue = mix("#f3c9bf", "#9a9694", frac);
  const tissueEdge = mix("#4a3f3c", "#2b2b2b", frac);
  const detail = mix("#e0b1a6", "#7d7a78", frac);
  const slow = { transition: "fill 2.4s ease, stroke 2.4s ease" };

  const leftLobe = `M 128 62 C 124 46, 100 44, 84 62 C 76 70, 70 82, 64 96 C 60 106, 62 112, 56 124 C 50 138, 52 146, 48 162 C 45 176, 48 184, 46 200 C 44 224, 48 246, 58 262 C 66 275, 78 284, 92 286 C 104 288, 116 284, 124 272 C 130 262, 132 250, 133 236 C 134 218, 132 208, 133 190 C 134 168, 132 150, 133 128 C 134 104, 131 78, 128 62 Z`;
  const rightLobe = `M 152 62 C 156 46, 180 44, 196 62 C 204 70, 210 82, 216 96 C 220 106, 218 112, 224 124 C 230 138, 228 146, 232 162 C 235 176, 232 184, 234 200 C 236 224, 232 246, 222 262 C 214 275, 202 284, 188 286 C 176 288, 164 284, 156 272 C 150 262, 148 250, 147 236 C 146 218, 148 208, 147 190 C 146 168, 148 150, 147 128 C 146 104, 149 78, 152 62 Z`;

  const tree = useMemo(() => {
    const rnd = mulberry32(seed);
    const segs = [];
    const grow = (x, y, angle, len, w, depth) => {
      if (depth === 0 || len < 4) return;
      const x2 = x + Math.cos(angle) * len;
      const y2 = y + Math.sin(angle) * len;
      segs.push({ x, y, x2, y2, w });
      const kids = depth > 3 ? 2 : rnd() > 0.4 ? 2 : 1;
      for (let i = 0; i < kids; i++) {
        const spread = 0.5 + rnd() * 0.5;
        const dir = i === 0 ? -spread : spread;
        grow(x2, y2, angle + dir * (0.6 + rnd() * 0.3), len * (0.68 + rnd() * 0.14), w * 0.62, depth - 1);
      }
    };
    grow(140, 70, Math.PI * 0.78, 34, 7, 6);
    grow(140, 70, Math.PI * 0.22, 34, 7, 6);
    return segs;
  }, [seed]);

  const wave = "M -88 10 Q -66 2, -44 10 T 0 10 T 44 10 T 88 10 T 132 10 T 176 10 T 220 10 T 264 10 T 308 10 T 352 10 L 352 400 L -88 400 Z";

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block", margin: "14px auto 0" }} aria-label="Lungs filling with polluted air">
      <defs>
        <clipPath id={`lobes-${seed}`}>
          <path d={leftLobe} />
          <path d={rightLobe} />
        </clipPath>
      </defs>

      <path d={leftLobe} fill={tissue} stroke={tissueEdge} strokeWidth="1.8" style={slow} />
      <path d={rightLobe} fill={tissue} stroke={tissueEdge} strokeWidth="1.8" style={slow} />

      <g stroke={detail} strokeWidth="1.4" fill="none" style={slow}>
        <path d="M 58 118 C 84 126, 110 128, 132 122" />
        <path d="M 50 156 C 78 168, 108 182, 130 200" />
        <path d="M 230 148 C 202 162, 172 180, 150 202" />
      </g>

      <g clipPath={`url(#lobes-${seed})`}>
        <g className="liquid" style={{ transform: `translateY(${TOP - 10 + surfaceShift}px)` }}>
          <path className="wave" d={wave} fill="#1b1b1b" opacity="0.92" />
        </g>
      </g>

      <g clipPath={`url(#lobes-${seed})`} strokeLinecap="round">
        {tree.map((s, i) => (
          <line key={i} x1={s.x} y1={s.y} x2={s.x2} y2={s.y2} stroke="#3a3a3a" strokeWidth={s.w} opacity="0.85" />
        ))}
      </g>

      <rect x="132" y="8" width="16" height="58" rx="8" fill="#e8e3e0" stroke="#2b2b2b" strokeWidth="1.8" />
      <g stroke="#9b938f" strokeWidth="1.4">
        {[16, 23, 30, 37, 44, 51, 58].map((y) => (
          <line key={y} x1="134" y1={y} x2="146" y2={y} />
        ))}
      </g>
      <path d="M 140 64 C 140 72, 132 76, 126 82 M 140 64 C 140 72, 148 76, 154 82" fill="none" stroke="#2b2b2b" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
