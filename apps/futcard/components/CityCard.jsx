"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { X, ChevronDown, ImagePlus, Link as LinkIcon } from "lucide-react";
import { CITIES, STATE_ABBR, STAT_ORDER, STAT_X, STAT_LABELS } from "../lib/cities";

/* ------------------------------------------------------------------ */

function CityPhoto({ src, fg }) {
  const [ok, setOk] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setOk(false);
    const probe = new window.Image();
    probe.onload = () => !cancelled && setOk(true);
    probe.onerror = () => !cancelled && setOk(false);
    probe.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!ok) {
    return (
      <div style={{ ...styles.photoPlaceholder, borderColor: fg, color: fg }}>
        <ImagePlus size={22} strokeWidth={1.5} style={{ opacity: 0.7 }} />
        <span style={styles.photoPlaceholderText}>Add {src.split("/").pop()}</span>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" style={styles.photoImg} />
  );
}

function initialIndexFromUrl() {
  if (typeof window === "undefined") return 0;
  const slug = new URLSearchParams(window.location.search).get("city");
  const i = CITIES.findIndex((c) => c.slug === slug);
  return i === -1 ? 0 : i;
}

export default function CityCard() {
  const [idx, setIdx] = useState(0);
  const [flipKey, setFlipKey] = useState(0);
  const [showInfo, setShowInfo] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);
  const cardRef = useRef(null);

  // read the initial city from ?city=<slug> after mount (client-only: URL isn't
  // known during SSR), so a shared link opens straight to that city's card.
  useEffect(() => {
    const i = initialIndexFromUrl();
    if (i !== 0) setIdx(i);
  }, []);

  const city = CITIES[idx];
  const tier = city.tier;

  const selectCity = (i) => {
    setIdx(i);
    setFlipKey((k) => k + 1);
    const url = new URL(window.location.href);
    url.searchParams.set("city", CITIES[i].slug);
    window.history.pushState(null, "", url);
  };

  const shareLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set("city", city.slug);
    try {
      await navigator.clipboard.writeText(url.toString());
    } catch {
      window.prompt("Copy this link:", url.toString());
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const applyTilt = (clientX, clientY) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;
    const px = (clientX - r.left) / r.width - 0.5;
    const py = (clientY - r.top) / r.height - 0.5;
    setTilt({ x: px * -20, y: py * 20 });
  };

  const onMouseMove = (e) => applyTilt(e.clientX, e.clientY);
  const onMouseLeave = () => setTilt({ x: 0, y: 0 });
  const onTouchMove = (e) => {
    const t = e.touches[0];
    if (t) applyTilt(t.clientX, t.clientY);
  };
  const onTouchEnd = () => setTilt({ x: 0, y: 0 });

  return (
    <div style={styles.page}>
      <style>{FONT_IMPORT}</style>

      <div style={styles.center}>
        <div key={`${city.slug}-${flipKey}`} className="cardSwitch" style={styles.cardSwitchWrap}>
          <div
            ref={cardRef}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            style={{
              ...styles.cardOuter,
              transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
            }}
            title={city.note}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={tier.image} alt={`${tier.name} foil`} style={styles.cardArt} />

            <div style={styles.photoSlot}>
              <CityPhoto src={`/images/cities/${city.slug}.webp`} fg={tier.fg} />
            </div>

            <div style={{ ...styles.ovr, color: tier.fg }}>{city.overall}</div>
            <div style={{ ...styles.tierLabel, color: tier.fg }}>
              {STATE_ABBR[city.state] || city.state.slice(0, 2).toUpperCase()}
            </div>

            <div style={styles.nameBlock}>
              <div style={{ ...styles.cityName, color: tier.fg }}>{city.city}</div>
              <div style={{ ...styles.stateName, color: tier.fg }}>{city.state}</div>
            </div>

            {STAT_ORDER.map((k) => (
              <div key={k} style={{ ...styles.statVal, left: `${STAT_X[k]}%`, color: tier.fg }}>
                {city.stats[k]}
              </div>
            ))}
          </div>
        </div>

        <CitySelect idx={idx} onSelect={selectCity} />

        <div style={styles.legend}>
          {STAT_ORDER.map((k) => (
            <div key={k} style={styles.legendItem}>
              <span style={styles.legendCode}>{k}</span>
              <span style={styles.legendLabel}>{STAT_LABELS[k]}</span>
            </div>
          ))}
        </div>

        <div style={styles.footnoteRow}>
          <button style={styles.footnote} onClick={shareLink}>
            <LinkIcon size={11} style={{ marginRight: 4, verticalAlign: -1 }} />
            {copied ? "link copied" : "share this city"}
          </button>
          <span style={styles.footnoteDot}>·</span>
          <button style={styles.footnote} onClick={() => setShowInfo(true)}>
            methodology and data
          </button>
        </div>
      </div>

      {showInfo && (
        <div style={styles.modalBg} onClick={() => setShowInfo(false)}>
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHead}>
              <div style={styles.modalTitle}>Methodology &amp; data</div>
              <button style={styles.closeBtn} onClick={() => setShowInfo(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <p style={styles.modalP}>
              Every city gets one overall rating (<b>OVR</b>), built from six 0–99 scores.
              It's a visualisation, not an official government figure.
            </p>

            <div style={styles.modalStatGrid}>
              <ModalStat code="LIV" label="Quality of Life" desc="Numbeo Health Care Index + MoHUA's Ease of Living Index (EoLI) 2020" />
              <ModalStat code="ECO" label="Economic Ability" desc="Dun & Bradstreet City Vitality Index (2025) + Numbeo Purchasing Power + EoLI" />
              <ModalStat code="SUS" label="Sustainability" desc="Numbeo Pollution Index (inverted) + EoLI Sustainability pillar" />
              <ModalStat code="CLN" label="Cleanliness" desc="Swachh Survekshan 2024–25 ranking" />
              <ModalStat code="GOV" label="Governance" desc="Municipal Performance Index (MPI) 2020" />
              <ModalStat code="SAF" label="Safety" desc="Numbeo Safety Index (2025), real crowdsourced data" />
            </div>

            <p style={styles.modalP}>
              <b>Why some cities are estimated:</b> Numbeo and the City Vitality Index only
              track a subset of Indian cities — big metros, plus whichever others get enough
              respondents. For any city outside that tracked set, LIV/ECO/SUS/SAF are estimated
              from similar cities in the same state or tier, and flagged as such in that card's
              tooltip. CLN and GOV come from Swachh Survekshan and MPI 2020 wherever a specific
              rank is known, the strongest single sources available for those two.
            </p>

            <p style={styles.modalP}>
              <b>Weights:</b> Quality of Life counts most (25%); the other five each count 15%.
              <b> Tiers:</b> Bronze under 55, Silver 55–59, Gold 60–64, Special Gold 65–69,
              Ultimate 70 and up — same foil progression as an Ultimate Team card.
            </p>

            <p style={styles.modalP}>
              Want a city's photo on its card? Drop a PNG named after the city (e.g.{" "}
              <code>surat.png</code>) into <code>public/images/cities/</code>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function ModalStat({ code, label, desc }) {
  return (
    <div style={styles.modalStat}>
      <div style={styles.modalStatCode}>{code}</div>
      <div>
        <div style={styles.modalStatLabel}>{label}</div>
        <div style={styles.modalStatDesc}>{desc}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   CitySelect — a minimal search-as-you-type combobox: click to open,
   type to filter, click or Enter to pick. Closes on outside click.
   ------------------------------------------------------------------ */
function CitySelect({ idx, onSelect }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  const selected = CITIES[idx];

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CITIES;
    return CITIES.filter(
      (c) => c.city.toLowerCase().includes(q) || c.state.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    const onDocDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", onDocDown);
    return () => document.removeEventListener("mousedown", onDocDown);
  }, []);

  const pick = (i) => {
    onSelect(i);
    setOpen(false);
    setQuery("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && matches.length > 0) {
      pick(CITIES.indexOf(matches[0]));
    } else if (e.key === "Escape") {
      setOpen(false);
      setQuery("");
      inputRef.current?.blur();
    }
  };

  return (
    <div ref={wrapRef} style={styles.selectWrap}>
      <div style={styles.selectLabel}>CITY</div>
      <div style={{ ...styles.selectBox, ...(open ? styles.selectBoxOpen : null) }}>
        <input
          ref={inputRef}
          style={styles.selectInput}
          value={open ? query : selected.city.toUpperCase()}
          placeholder={selected.city.toUpperCase()}
          onFocus={() => {
            setOpen(true);
            setQuery("");
          }}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <ChevronDown size={16} style={{ opacity: 0.45, flexShrink: 0 }} />
      </div>

      {open && (
        <div style={styles.selectList}>
          {matches.length === 0 && <div style={styles.selectEmpty}>No match</div>}
          {matches.map((c) => (
            <button
              key={c.city}
              style={{
                ...styles.selectItem,
                ...(CITIES.indexOf(c) === idx ? styles.selectItemActive : null),
              }}
              onClick={() => pick(CITIES.indexOf(c))}
            >
              <span style={styles.selectItemCity}>{c.city}</span>
              <span style={styles.selectItemState}>{c.state}</span>
              <span style={styles.selectItemOvr}>{c.overall}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */

const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap');

@keyframes cardSwitch {
  0% { opacity: 0; transform: scale(0.96) translateY(10px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
.cardSwitch { animation: cardSwitch 0.5s cubic-bezier(.2,.8,.2,1); }

@media (prefers-reduced-motion: reduce) {
  .cardSwitch { animation: none; }
}
`;

const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    background: "#ffffff",
    color: "#111318",
    fontFamily: "'IBM Plex Sans', sans-serif",
    boxSizing: "border-box",
  },
  center: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 28,
    padding: "48px 20px",
  },
  cardSwitchWrap: {
    // isolates the switch-in animation from the per-frame tilt transform below
  },
  cardOuter: {
    position: "relative",
    width: 300,
    height: 420,
    flexShrink: 0,
    filter: "drop-shadow(0 24px 40px rgba(20,20,30,0.18))",
    transition: "transform 0.15s ease-out",
  },
  cardArt: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    pointerEvents: "none",
    userSelect: "none",
  },
  photoSlot: {
    position: "absolute",
    left: "11%",
    right: "10%",
    top: "10%",
    height: "50%",
    overflow: "hidden",
    // fades the bottom ~40% of the photo to transparent so it blends into
    // the card's own foil instead of ending in a hard rectangular edge
    WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 58%, transparent 96%)",
    maskImage: "linear-gradient(to bottom, black 0%, black 58%, transparent 96%)",
  },
  photoImg: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
    objectPosition: "center bottom",
    display: "block",
  },
  photoPlaceholder: {
    width: "100%",
    height: "78%",
    marginTop: "8%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderRadius: 10,
    opacity: 0.55,
    background: "rgba(0,0,0,0.06)",
  },
  photoPlaceholderText: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 9,
    letterSpacing: "0.02em",
  },
  ovr: {
    position: "absolute",
    left: "16%",
    top: "22.5%",
    fontFamily: "'Fraunces', serif",
    fontWeight: 700,
    fontSize: 38,
    lineHeight: 1,
  },
  tierLabel: {
    position: "absolute",
    left: "16.5%",
    top: "31.5%",
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 15,
    letterSpacing: "0.1em",
    opacity: 0.85,
  },
  nameBlock: {
    position: "absolute",
    left: "10%",
    right: "10%",
    top: "55.5%",
    textAlign: "center",
  },
  cityName: {
    fontFamily: "'Fraunces', serif",
    fontWeight: 800,
    fontSize: 25,
    lineHeight: 1.1,
  },
  stateName: {
    fontFamily: "'IBM Plex Sans', sans-serif",
    fontSize: 15,
    fontWeight: 800,
    opacity: 0.75,
    marginTop: 2,
  },
  statVal: {
    position: "absolute",
    top: "76%",
    transform: "translateX(-50%)",
    fontFamily: "'IBM Plex Mono', monospace",
    fontWeight: 600,
    fontSize: 15,
  },

  /* ---- city select ---- */
  selectWrap: {
    position: "relative",
    width: 320,
    maxWidth: "90vw",
  },
  selectLabel: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 11,
    letterSpacing: "0.18em",
    color: "#8a8f9c",
    marginBottom: 8,
  },
  selectBox: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    borderWidth: 1.5,
    borderStyle: "solid",
    borderColor: "#d8dae0",
    borderRadius: 4,
    padding: "12px 14px",
    background: "#fff",
  },
  selectBoxOpen: {
    borderColor: "#111318",
  },
  selectInput: {
    flex: 1,
    border: "none",
    outline: "none",
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 16,
    letterSpacing: "0.04em",
    color: "#111318",
    background: "transparent",
  },
  selectList: {
    position: "absolute",
    top: "calc(100% + 6px)",
    left: 0,
    right: 0,
    background: "#fff",
    border: "1.5px solid #111318",
    borderRadius: 4,
    maxHeight: 280,
    overflowY: "auto",
    zIndex: 5,
    boxShadow: "0 16px 32px rgba(20,20,30,0.12)",
  },
  selectItem: {
    width: "100%",
    display: "flex",
    alignItems: "baseline",
    gap: 8,
    padding: "10px 14px",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid #eee",
    cursor: "pointer",
    textAlign: "left",
    fontFamily: "'IBM Plex Sans', sans-serif",
  },
  selectItemActive: {
    background: "#f4f4f6",
  },
  selectItemCity: {
    fontSize: 14,
    fontWeight: 600,
    color: "#111318",
  },
  selectItemState: {
    fontSize: 11.5,
    color: "#8a8f9c",
    flex: 1,
  },
  selectItemOvr: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 12.5,
    color: "#8a8f9c",
  },
  selectEmpty: {
    padding: "12px 14px",
    fontSize: 13,
    color: "#8a8f9c",
    fontFamily: "'IBM Plex Sans', sans-serif",
  },

  /* ---- legend ---- */
  legend: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "8px 20px",
    maxWidth: "94vw",
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  legendCode: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontWeight: 600,
    fontSize: 10.5,
    color: "#fff",
    background: "#111318",
    borderRadius: 4,
    padding: "2px 5px",
  },
  legendLabel: {
    fontSize: 12,
    color: "#5a5e69",
  },

  /* ---- footnote + modal ---- */
  footnoteRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  footnoteDot: {
    color: "#c8cad0",
    fontSize: 12.5,
  },
  footnote: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 12.5,
    letterSpacing: "0.04em",
    color: "#9a9fac",
    textDecoration: "underline",
    textUnderlineOffset: 3,
    padding: 0,
  },
  modalBg: {
    position: "fixed",
    inset: 0,
    background: "rgba(20,20,30,0.35)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    zIndex: 10,
  },
  modal: {
    background: "#fff",
    border: "1px solid #e4e5e9",
    borderRadius: 12,
    padding: 26,
    maxWidth: 480,
    width: "100%",
    maxHeight: "85vh",
    overflowY: "auto",
    boxShadow: "0 30px 60px rgba(20,20,30,0.25)",
  },
  modalHead: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  modalTitle: {
    fontFamily: "'Fraunces', serif",
    fontWeight: 600,
    fontSize: 19,
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    color: "#111318",
    cursor: "pointer",
  },
  modalP: {
    fontSize: 13.5,
    lineHeight: 1.6,
    color: "#33363f",
    margin: "14px 0",
  },
  modalStatGrid: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    margin: "16px 0",
    padding: "14px 0",
    borderTop: "1px solid #eee",
    borderBottom: "1px solid #eee",
  },
  modalStat: {
    display: "flex",
    gap: 12,
    alignItems: "flex-start",
  },
  modalStatCode: {
    fontFamily: "'IBM Plex Mono', monospace",
    fontWeight: 600,
    fontSize: 12,
    color: "#fff",
    background: "#111318",
    borderRadius: 4,
    padding: "3px 6px",
    flexShrink: 0,
    marginTop: 1,
  },
  modalStatLabel: {
    fontSize: 13.5,
    fontWeight: 600,
    color: "#111318",
  },
  modalStatDesc: {
    fontSize: 12.5,
    color: "#70747f",
    lineHeight: 1.45,
    marginTop: 1,
  },
};
