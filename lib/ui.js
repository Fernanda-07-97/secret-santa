"use client";
import { useState, useRef, useEffect } from "react";
import { lines } from "./api";

// Small seeded random so torn edges stay the same between renders.
function rng(seed) {
  let s = 0;
  for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// A torn-paper outline: jagged along each edge.
export function torn(seed, j = 2.2, steps = 26) {
  const r = rng(seed);
  const pts = [];
  const J = () => (r() * j).toFixed(2);
  for (let i = 0; i <= steps; i++) pts.push(`${((i / steps) * 100).toFixed(1)}% ${J()}%`);
  for (let i = 1; i <= steps / 2; i++) pts.push(`${(100 - r() * j * .6).toFixed(2)}% ${((i / (steps / 2)) * 100).toFixed(1)}%`);
  for (let i = steps; i >= 0; i--) pts.push(`${((i / steps) * 100).toFixed(1)}% ${(100 - r() * j).toFixed(2)}%`);
  for (let i = steps / 2 - 1; i > 0; i--) pts.push(`${(r() * j * .6).toFixed(2)}% ${((i / (steps / 2)) * 100).toFixed(1)}%`);
  return `polygon(${pts.join(",")})`;
}

export function Tape({ color = "beige", style }) {
  return <span className={`tape ${color}`} style={style} aria-hidden="true" />;
}

export function Scrap({ seed, tone = "white", rotate = 0, tapes = [], jag = 2.2, className = "", style, children }) {
  return (
    <section className={`scrap ${tone} ${className}`} style={{ transform: `rotate(${rotate}deg)`, ...style }}>
      <div className={`bg ${tone}`} style={{ clipPath: torn(seed, jag) }} />
      {tapes.map((t, i) => <Tape key={i} color={t.c} style={t.s} />)}
      <div className="in">{children}</div>
    </section>
  );
}

const RF = [
  { f: "Abril Fatface, serif", bg: "#f3ead6", c: "#2b2a26" },
  { f: "Archivo Black, sans-serif", bg: "#2f6b33", c: "#f3ead6" },
  { f: "DM Serif Display, serif", bg: "#d23b2e", c: "#f3ead6" },
  { f: "Bowlby One, sans-serif", bg: "#e9e4d8", c: "#2b2a26" },
  { f: "Abril Fatface, serif", bg: "#e2b84a", c: "#2b2a26" },
  { f: "Archivo Black, sans-serif", bg: "#f3ead6", c: "#d23b2e" },
  { f: "DM Serif Display, serif", bg: "#2b4a8b", c: "#f3ead6" },
];

export function Ransom({ text, seed = "r" }) {
  const r = rng(seed + text);
  return (
    <h1 className="ransom" aria-label={text}>
      {text.split(" ").map((w, wi) => (
        <span className="w" key={wi} aria-hidden="true">
          {[...w].map((ch, i) => {
            const s = RF[Math.floor(r() * RF.length)];
            return (
              <span key={i} className="l" style={{ fontFamily: s.f, background: s.bg, color: s.c, transform: `rotate(${(r() * 10 - 5).toFixed(1)}deg) translateY(${(r() * 6 - 3).toFixed(0)}px)`, clipPath: torn(seed + w + i, 6, 6) }}>
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

function Item({ text }) {
  const parts = text.split(/(https:\/\/\S+)/g);
  return (
    <li>
      {parts.map((p, i) =>
        p.startsWith("https://") ? <a key={i} href={p} target="_blank" rel="noopener noreferrer">ver enlace</a> : <span key={i}>{p}</span>
      )}
    </li>
  );
}

export function LetterBody({ text, from, dear = "Querido Santa Secreto:", love = "Con cariño," }) {
  return (
    <div className="letter">
      <div className="salute">{dear}</div>
      <ul>{lines(text).map((l, i) => <Item key={i} text={l} />)}</ul>
      {from ? <div className="sign">{love} {from}</div> : null}
    </div>
  );
}

// Paper Santa hat, cut from red and white paper.
export function Hat({ style }) {
  return (
    <svg viewBox="0 0 200 150" style={style} aria-hidden="true">
      <path d="M22 118 C 40 60, 90 18, 150 22 C 168 24, 182 40, 178 58 C 160 46, 140 50, 128 72 C 118 92, 120 108, 124 118 Z" fill="#d23b2e" />
      <path d="M8 112 L 196 104 L 194 140 L 12 146 Z" fill="#f3ead6" />
      <circle cx="178" cy="62" r="20" fill="#f3ead6" />
    </svg>
  );
}

export function Cutout({ slug, name }) {
  const [missing, setMissing] = useState(!slug);
  if (missing) {
    return (
      <div className="cutout">
        <div className="ph" style={{ position: "relative" }}>
          <Hat style={{ position: "absolute", top: 0, left: "8%", width: "84%" }} />
          <span style={{ fontSize: 120, fontWeight: 800, lineHeight: 1, marginBottom: 20 }}>{(name || "?")[0]}</span>
        </div>
      </div>
    );
  }
  return (
    <div className="cutout">
      <img src={`/cutouts/${slug}.png`} alt={name} onError={() => setMissing(true)} />
    </div>
  );
}

/* ---------------- Collage poster header ---------------- */
const BULBS = ["#e2b84a", "#d23b2e", "#3d7a3a", "#f3ead6", "#d23b2e"];
const C9 = [
  ["#f2a39a", "#c8373a", "#8f1f22"], ["#f7dd94", "#e0ad35", "#a8781c"], ["#b9d79e", "#4e8a3e", "#2c5a24"],
  ["#c4d4ee", "#6f8fc4", "#3f5a8c"], ["#f2a39a", "#c8373a", "#8f1f22"], ["#f7dd94", "#e0ad35", "#a8781c"], ["#b9d79e", "#4e8a3e", "#2c5a24"],
];
export function Garland() {
  // Watercolour C9 bulbs on a drooping wire: they switch on one by one, then twinkle on their own.
  const W = 1100, step = 32, bulbs = [], defs = [];
  let wire = "M0 6";
  for (let x = 0; x < W; x += step) wire += ` Q ${x + step / 2} 14 ${x + step} 6`;
  for (let i = 0, x = step / 2; x < W; x += step, i++) {
    const [hi, c, lo] = C9[i % C9.length];
    const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    const y = 12, tilt = (i % 2 ? 1 : -1) * (6 + r * 8);
    defs.push(
      <radialGradient key={"g" + i} id={`c9-${i}`} cx="38%" cy="30%" r="75%"><stop offset="0" stopColor={hi} /><stop offset=".55" stopColor={c} /><stop offset="1" stopColor={lo} /></radialGradient>,
      <radialGradient key={"h" + i} id={`c9h-${i}`}><stop offset="0" stopColor={c} stopOpacity=".55" /><stop offset=".45" stopColor={c} stopOpacity=".22" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>
    );
    bulbs.push(
      <g key={x} className="bulb2" transform={`rotate(${tilt} ${x} ${y}) translate(${x} ${y}) scale(.5) translate(${-x} ${-y})`} style={{ "--on": `${i * .12}s`, "--tw": `${(1.8 + r * 2.6).toFixed(2)}s`, "--twd": `${(i * .12 + .7 + r * 2).toFixed(2)}s` }}>
        <circle className="halo" cx={x} cy={y + 20} r="30" fill={`url(#c9h-${i})`} />
        <path d={`M${x - 5} ${y} h10 l1 9 h-12 z`} fill="#2f5a2a" stroke="#1f3d1c" strokeWidth=".8" />
        <g filter="url(#wc)">
          <path className="lens" d={`M${x} ${y + 8} C ${x + 11} ${y + 10} ${x + 12} ${y + 26} ${x} ${y + 40} C ${x - 12} ${y + 26} ${x - 11} ${y + 10} ${x} ${y + 8} Z`} fill={`url(#c9-${i})`} />
          <path className="lit" d={`M${x} ${y + 8} C ${x + 11} ${y + 10} ${x + 12} ${y + 26} ${x} ${y + 40} C ${x - 12} ${y + 26} ${x - 11} ${y + 10} ${x} ${y + 8} Z`} fill={`url(#c9-${i})`} />
          <path d={`M${x - 4} ${y + 14} q -3 8 0 16`} stroke="#fff" strokeOpacity=".55" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </g>
      </g>
    );
  }
  return (
    <div className="lights" aria-hidden="true">
      <svg viewBox={`0 0 ${W} 44`} preserveAspectRatio="xMidYMin slice">
        <defs>
          <filter id="wc" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" /><feDisplacementMap in="SourceGraphic" scale="1.8" /><feGaussianBlur stdDeviation=".35" /></filter>
          {defs}
        </defs>
        <path d={wire} stroke="#2f4a2a" strokeWidth="1.6" fill="none" />
        {bulbs}
      </svg>
    </div>
  );
}

// Torn green paper tree with a gold star, like the collage posters.
export function PaperTree({ style }) {
  const tiers = [
    { y: 40, w: 60, h: 70, c: "#3d7a3a" },
    { y: 80, w: 92, h: 80, c: "#2f6b33" },
    { y: 128, w: 124, h: 88, c: "#4a8a45" },
    { y: 180, w: 158, h: 96, c: "#2f6b33" },
  ];
  return (
    <svg viewBox="0 0 200 320" style={style} aria-hidden="true">
      <defs>
        <filter id="cut" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence baseFrequency=".9" numOctaves="1" seed="4" /><feDisplacementMap in="SourceGraphic" scale="4" /></filter>
        <pattern id="newsp" width="40" height="8" patternUnits="userSpaceOnUse"><rect width="40" height="8" fill="#e9e4d8" /><rect y="2" width="34" height="1.4" fill="#8d877b" /><rect y="5" width="26" height="1.4" fill="#8d877b" /></pattern>
      </defs>
      <rect x="88" y="268" width="24" height="40" fill="#7a5a3a" filter="url(#cut)" />
      {tiers.map((t, i) => (
        <g key={i} filter="url(#cut)">
          <path d={`M100 ${t.y} L${100 + t.w / 2} ${t.y + t.h} L${100 - t.w / 2} ${t.y + t.h} Z`} fill={t.c} />
          <path d={`M${100 - t.w / 2 + 14} ${t.y + t.h - 10} q ${t.w / 4} -10 ${t.w / 2} 0 t ${t.w / 3} -4`} stroke="#e2b84a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <rect x="70" y="214" width="34" height="18" fill="url(#newsp)" transform="rotate(-8 87 223)" filter="url(#cut)" />
      {[[84, 98], [118, 150], [76, 196], [128, 236], [100, 140], [60, 250]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#d23b2e" />)}
      <path d="M100 6 L106 26 L126 30 L106 36 L100 56 L94 36 L74 30 L94 26 Z" fill="#e2b84a" stroke="#1d1b17" strokeWidth="1" />
    </svg>
  );
}

function Flake({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#2f4a3a" strokeWidth="2.2" strokeLinecap="round">
      {[0, 60, 120].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 -12 V12" /><path d="M-4 -8 L0 -5 L4 -8 M-4 8 L0 5 L4 8" fill="none" /></g>)}
    </g>
  );
}

const TC = ["#d23b2e", "#d23b2e", "#c4362a", "#d84434"];
function CutTitle({ text, color }) {
  const r = rng("title" + text);
  return (
    <span className="cuttitle" aria-hidden="true">
      {[...text].map((ch, i) => (
        <span key={i} style={{ color: color || TC[i % TC.length], transform: `rotate(${(r() * 8 - 4).toFixed(1)}deg) translateY(${(r() * 8 - 4).toFixed(0)}px) scaleY(${(1 + r() * .16).toFixed(2)})` }}>{ch}</span>
      ))}
    </span>
  );
}

export function Banner({ text = "FELIZ NAVIDAD", sub = "24 de diciembre · Nochebuena" }) {
  const [w1, ...rest] = text.split(" ");
  return (
    <header className="poster">
      <div className="poster-bg" style={{ clipPath: torn("poster", 2.6, 30) }} />
      <svg className="flakes" viewBox="0 0 400 300" aria-hidden="true"><Flake x={30} y={250} /><Flake x={372} y={40} s={.8} /><Flake x={210} y={282} s={.7} /></svg>
      <div className="label" aria-hidden="true">
        <b>100% NAVIDAD</b>
        <span>Relájate. Come, brinda y sé feliz.</span>
      </div>
      <h1 className="ptitle" aria-label={text}>
        <CutTitle text={w1} />
        {rest.length ? <CutTitle text={rest.join(" ")} color="#2f6b33" /> : null}
      </h1>
      <p className="psub">{sub}</p>
      <PaperTree style={{ position: "absolute", right: "2%", bottom: 6, width: "34%", maxWidth: 190, zIndex: 1 }} />
    </header>
  );
}

export function Starburst({ style }) {
  const pts = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2, rr = i % 2 ? 62 : 100 - (i % 4) * 6;
    pts.push(`${(100 + Math.cos(a) * rr).toFixed(1)},${(100 + Math.sin(a) * rr).toFixed(1)}`);
  }
  const pts2 = pts.map((p) => { const [x, y] = p.split(",").map(Number); return `${(100 + (x - 100) * .78).toFixed(1)},${(100 + (y - 100) * .78).toFixed(1)}`; });
  return (
    <svg viewBox="0 0 200 200" style={style} aria-hidden="true">
      <polygon points={pts.join(" ")} fill="#e2b84a" />
      <polygon points={pts2.join(" ")} fill="#d23b2e" transform="rotate(6 100 100)" />
      {[[30, 40], [170, 60], [160, 170], [40, 160], [100, 18]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 6} L${x + 2} ${y - 2} L${x + 6} ${y} L${x + 2} ${y + 2} L${x} ${y + 6} L${x - 2} ${y + 2} L${x - 6} ${y} L${x - 2} ${y - 2} Z`} fill="#f3ead6" />)}
    </svg>
  );
}

// Cut-out letters for a name
const NAMEF = [
  { f: "Abril Fatface, serif", bg: "#f3ead6", c: "#1d1b17" },
  { f: "Archivo Black, sans-serif", bg: "#1d1b17", c: "#f3ead6" },
  { f: "DM Serif Display, serif", bg: "#d23b2e", c: "#f3ead6" },
  { f: "Bowlby One, sans-serif", bg: "#e2b84a", c: "#1d1b17" },
  { f: "Abril Fatface, serif", bg: "#e9e4d8", c: "#1d1b17" },
  { f: "Archivo Black, sans-serif", bg: "#2f6b33", c: "#f3ead6" },
  { f: "DM Serif Display, serif", bg: "#f3ead6", c: "#d23b2e" },
  { f: "Bowlby One, sans-serif", bg: "#2c3f7a", c: "#f3ead6" },
];
export function CutName({ text, size = 46, seed = "n" }) {
  const r = rng(seed + text);
  return (
    <span className="cutname" aria-label={text} role="img">
      {text.split(" ").map((w, wi) => (
        <span className="w" key={wi}>
          {[...w].map((ch, i) => {
            const s = NAMEF[Math.floor(r() * NAMEF.length)];
            return <span key={i} className="l" style={{ fontSize: size, fontFamily: s.f, background: s.bg, color: s.c, transform: `rotate(${(r() * 10 - 5).toFixed(1)}deg) translateY(${(r() * 6 - 3).toFixed(0)}px)`, clipPath: torn(seed + w + i + ch, 7, 6) }}>{ch}</span>;
          })}
        </span>
      ))}
    </span>
  );
}

const SOCKS = ["s-check", "s-wave", "s-stars", "s-plaid", "s-floral", "s-ribbed", "s-fair", "s-stripe", "s-scallop"];
const CUFFS = ["#f3ead6", "#d23b2e", "#f3ead6", "#2f6b33", "#f3ead6", "#e2b84a"];
const BOWS = ["#d23b2e", "#e2b84a", "#2c3f7a", "#d23b2e"];

// A stretch of pine garland along the mantel, with little ornaments and (every other one) a red bow.
function Garland2({ i }) {
  const r = (k) => Math.abs(Math.sin((i * 31 + k) * 12.9898) * 43758.5453) % 1;
  const needles = [];
  for (let k = 0; k < 46; k++) {
    const x = -8 + (k / 45) * 86, y = 2 + Math.sin((x / 86) * Math.PI * 2) * 1.5;
    const a = r(k) * Math.PI * 2, l = 4 + r(k + 99) * 4;
    needles.push(<path key={k} d={`M${x} ${y} l${Math.cos(a) * l} ${Math.sin(a) * l * .7}`} stroke={["#2f6b33", "#3f7d3a", "#25562a", "#557f3e"][k % 4]} strokeWidth="1.5" strokeLinecap="round" />);
  }
  const balls = [8, 26, 44, 62].map((x, k) => <circle key={k} cx={x + r(k) * 6} cy={4 + r(k + 7) * 4} r="2" fill={["#e2b84a", "#d23b2e", "#f3ead6", "#e2b84a"][(k + i) % 4]} stroke="rgba(0,0,0,.25)" strokeWidth=".3" />);
  return (
    <g>
      <path d="M-8 2 Q 13 6 35 2 T 78 2" stroke="#25562a" strokeWidth="5" fill="none" strokeLinecap="round" />
      {needles}{balls}
      {true ? (
        <g transform="translate(-4 1)">
          <path d="M0 0 C-6 -8 -14 -6 -12 1 C-11 6 -4 4 0 0 Z M0 0 C6 -8 14 -6 12 1 C11 6 4 4 0 0 Z" fill="#c62f26" stroke="#7a1c16" strokeWidth=".6" />
          <path d="M-1 1 L-6 14 L-3 12 L-1 15 Z M1 1 L6 14 L3 12 L1 15 Z" fill="#b8322a" stroke="#7a1c16" strokeWidth=".5" />
          <ellipse cx="0" cy="0.5" rx="2.6" ry="2.4" fill="#a8261f" />
        </g>
      ) : null}
    </g>
  );
}

function CuffName({ name, x, ink }) {
  const words = name.split(" ");
  const two = words.length > 1 && name.length > 8;
  const lines = two ? [words[0], words.slice(1).join(" ")] : [name];
  const longest = Math.max(...lines.map((l) => l.length));
  const size = Math.min(8.8, 44 / (longest * 0.6));
  return (
    <text x={x} y={two ? 21.2 : 24.6} textAnchor="middle" fontFamily="Special Elite, Courier New, monospace" fontSize={size} fill={ink}>
      {lines.map((l, k) => <tspan key={k} x={x} dy={k ? size * 1.05 : 0}>{l}</tspan>)}
    </text>
  );
}

export function Stocking({ name, filled, i }) {
  const v = SOCKS[i % SOCKS.length], cuff = CUFFS[i % CUFFS.length], flip = false;
  const ink = cuff === "#f3ead6" || cuff === "#e2b84a" ? "#1d1b17" : "#f3ead6";
  return (
    <div className="sock">
      <svg viewBox="0 -10 70 114" aria-label={name}>
        <g className="hang" style={{ animationDelay: `${(i % 4) * 0.5}s`, transformOrigin: flip ? "42px 5px" : "28px 5px" }}><g transform={flip ? "translate(70 0) scale(-1 1)" : undefined}>
          <path d="M28 14 L28 4" stroke="#1d1b17" strokeWidth="1.2" />
          {filled ? (
            <g>
              <path d="M46 26 L46 2 Q46 -6 38 -4 Q32 -2 34 6" fill="none" stroke="#f3ead6" strokeWidth="6" strokeLinecap="round" />
              <path d="M46 26 L46 2 Q46 -6 38 -4 Q32 -2 34 6" fill="none" stroke="#d23b2e" strokeWidth="6" strokeDasharray="4 5" strokeLinecap="round" />
              <rect x="14" y="4" width="20" height="22" fill="#e2b84a" stroke="#2b2a26" strokeWidth="1" transform="rotate(-10 24 15)" />
              <rect x="22" y="4" width="4" height="22" fill="#d23b2e" transform="rotate(-10 24 15)" />
            </g>
          ) : null}
          <path d="M14 26 L14 66 Q14 92 38 92 L54 92 Q66 92 66 80 Q66 68 52 66 L42 63 L42 26 Z" fill={`url(#${v})`} stroke="#2b2a26" strokeWidth="1.4" />
          <path d="M38 92 L54 92 Q66 92 66 80 Q66 72 58 68 Q50 78 38 80 Z" fill="rgba(243,234,214,.85)" stroke="#2b2a26" strokeWidth="1" />
          <rect x="4" y="14" width="50" height="17" rx="3" fill={cuff} stroke="#2b2a26" strokeWidth="1.4" />
        </g>
        <CuffName name={name} x={flip ? 41 : 29} ink={ink} /></g>
        <Garland2 i={i} />
      </svg>
    </div>
  );
}

export function SockDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <pattern id="s-check" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#f3ead6" /><rect width="5" height="5" fill="#2f6b33" /><rect x="5" y="5" width="5" height="5" fill="#2f6b33" /></pattern>
        <pattern id="s-wave" width="20" height="12" patternUnits="userSpaceOnUse"><rect width="20" height="12" fill="#d23b2e" /><path d="M-2 6 Q3 2 8 6 T18 6 T28 6" stroke="#f3ead6" strokeWidth="2.6" fill="none" /></pattern>
        <pattern id="s-stars" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#2c3f7a" /><path d="M5 2 L5.8 4.6 L8.4 5.4 L5.8 6.2 L5 8.8 L4.2 6.2 L1.6 5.4 L4.2 4.6 Z" fill="#e2b84a" /></pattern>
        <pattern id="s-scallop" width="10" height="8" patternUnits="userSpaceOnUse"><rect width="10" height="8" fill="#e2b84a" /><path d="M0 0 Q2.5 5 5 0 Q7.5 5 10 0" stroke="#f3ead6" strokeWidth="1.2" fill="none" /></pattern>
        <pattern id="s-ribbed" width="8" height="10" patternUnits="userSpaceOnUse"><rect width="8" height="10" fill="#2f6b33" /><rect x="3" width="1.6" height="10" fill="#e2b84a" /></pattern>
        <pattern id="s-floral" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#f3ead6" /><circle cx="7" cy="7" r="2.2" fill="#d23b2e" /><circle cx="7" cy="7" r="0.9" fill="#e2b84a" /><circle cx="1" cy="1" r="1" fill="#4f6f4f" /></pattern>
        <pattern id="s-plaid" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#b8322a" /><rect x="5" width="5" height="16" fill="rgba(20,10,8,.35)" /><rect y="5" width="16" height="5" fill="rgba(20,10,8,.35)" /><rect x="13" width="1" height="16" fill="rgba(255,240,220,.6)" /><rect y="13" width="16" height="1" fill="rgba(255,240,220,.6)" /></pattern>
        <pattern id="s-fair" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#f3ead6" /><path d="M6 1 L9 6 L6 11 L3 6 Z" fill="#2c3f7a" /><circle cx="0" cy="0" r="1.4" fill="#d23b2e" /><circle cx="12" cy="12" r="1.4" fill="#d23b2e" /></pattern>
        <pattern id="s-stripe" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#f3ead6" /><rect width="10" height="5" fill="#2f6b33" /></pattern>
      </defs>
    </svg>
  );
}

export function DateStamp({ text = "'26 12 24" }) {
  return <span className="datestamp">{text}</span>;
}

/* ---------------- Typewriter editor ---------------- */
let actx = null;
function audio() {
  if (typeof window === "undefined") return null;
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); return actx; } catch { return null; }
}
function clack(kind) {
  const a = audio(); if (!a) return;
  const t = a.currentTime;
  if (kind === "bell") {
    const o = a.createOscillator(), g = a.createGain();
    o.type = "sine"; o.frequency.value = 2100;
    g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + 0.9);
  }
  const len = kind === "space" ? 0.05 : 0.035;
  const buf = a.createBuffer(1, Math.floor(a.sampleRate * len), a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
  const src = a.createBufferSource(); src.buffer = buf;
  const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = kind === "space" ? 900 : 1800 + Math.random() * 600; f.Q.value = 0.8;
  const g = a.createGain(); g.gain.value = kind === "back" ? 0.25 : 0.5;
  src.connect(f).connect(g).connect(a.destination); src.start(t);
}

export function Typewriter({ value, onChange, placeholder, label = "Mis deseos", words = { hint: "Enter = nuevo renglón (ding)", on: "Sonido: sí", off: "Sonido: no" } }) {
  const ta = useRef(null);
  const [hit, setHit] = useState(-1);
  const [sound, setSound] = useState(true);
  useEffect(() => { try { if (localStorage.getItem("tw-sound") === "0") setSound(false); } catch {} }, []);
  useEffect(() => {
    const el = ta.current; if (!el) return;
    el.style.height = "auto"; el.style.height = Math.max(252, el.scrollHeight) + "px";
  }, [value]);

  function keyDown(e) {
    if (!sound || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Enter") clack("bell");
    else if (e.key === "Backspace") clack("back");
    else if (e.key === " ") clack("space");
    else if (e.key.length === 1) clack("key");
  }
  function change(e) {
    const v = e.target.value;
    const pos = e.target.selectionStart || 0;
    if (v.length > value.length) setHit(pos - 1); else setHit(-1);
    onChange(v);
  }
  function toggle() {
    const n = !sound; setSound(n);
    try { localStorage.setItem("tw-sound", n ? "1" : "0"); } catch {}
    if (n) clack("key");
  }

  const chars = [...value];
  let k = 0;
  return (
    <>
      <div className="tw">
        <div className="ink" aria-hidden="true">
          {chars.map((ch, i) => {
            const j = (Math.sin(i * 12.9898 + ch.charCodeAt(0) * 78.233) * 43758.5453) % 1;
            const r = Math.abs(j);
            k++;
            return <span key={i} className={i === hit ? "hit" : ""} style={{ top: `${(r * 2 - 1).toFixed(1)}px`, opacity: (0.72 + r * 0.28).toFixed(2) }}>{ch}</span>;
          })}
          <span>{"​"}</span>
        </div>
        <textarea ref={ta} aria-label={label} value={value} onChange={change} onKeyDown={keyDown} placeholder={placeholder} maxLength={5000} spellCheck={false} />
      </div>
      <div className="twbar">
        <span>{words.hint}</span>
        <button type="button" className="paper" onClick={toggle} aria-pressed={sound}>{sound ? words.on : words.off}</button>
      </div>
    </>
  );
}

/* Stockings in even rows: never a lonely one on the last row. */
export function SockRows({ people }) {
  const ref = useRef(null);
  const [per, setPer] = useState(4);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const fit = () => setPer(Math.max(3, Math.min(7, Math.floor(el.clientWidth / 78))));
    fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect();
  }, []);
  const n = people.length, rows = Math.max(1, Math.ceil(n / per));
  const base = Math.floor(n / rows), extra = n % rows;
  const out = []; let k = 0;
  for (let r = 0; r < rows; r++) { const c = base + (r < extra ? 1 : 0); out.push(people.slice(k, k + c).map((p, j) => ({ ...p, i: k + j }))); k += c; }
  return (
    <div className="mantel" ref={ref}>
      {out.map((row, r) => (
        <div className="sockrow" key={r}>
          {row.map((p) => <div className="sockcell" key={p.i} style={{ width: `${100 / per}%` }}><Stocking i={p.i} name={p.name} filled={p.filled} /></div>)}
        </div>
      ))}
    </div>
  );
}
