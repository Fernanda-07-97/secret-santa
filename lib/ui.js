"use client";
import { useState } from "react";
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
  { f: "Abril Fatface, serif", bg: "#fbf8f2", c: "#1d1a17" },
  { f: "Archivo Black, sans-serif", bg: "#1d1a17", c: "#fbf8f2" },
  { f: "Special Elite, monospace", bg: "#c8302c", c: "#fff" },
  { f: "Permanent Marker, cursive", bg: "#f4d3d3", c: "#1d1a17" },
  { f: "Abril Fatface, serif", bg: "#d9c3a0", c: "#1d1a17" },
  { f: "Archivo Black, sans-serif", bg: "#fbf8f2", c: "#c8302c" },
  { f: "Courier Prime, monospace", bg: "#2c4fa3", c: "#fff" },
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

export function LetterBody({ text, from }) {
  return (
    <div className="letter">
      <div className="salute">Querido Santa Secreto:</div>
      <ul>{lines(text).map((l, i) => <Item key={i} text={l} />)}</ul>
      {from ? <div className="sign">Con cariño, {from}</div> : null}
    </div>
  );
}

// Paper Santa hat, cut from red and white paper.
export function Hat({ style }) {
  return (
    <svg viewBox="0 0 200 150" style={style} aria-hidden="true">
      <path d="M22 118 C 40 60, 90 18, 150 22 C 168 24, 182 40, 178 58 C 160 46, 140 50, 128 72 C 118 92, 120 108, 124 118 Z" fill="#c8302c" />
      <path d="M8 112 L 196 104 L 194 140 L 12 146 Z" fill="#fbf8f2" />
      <circle cx="178" cy="62" r="20" fill="#fbf8f2" />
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
          <span className="marker" style={{ fontSize: 120, lineHeight: 1, marginBottom: 20 }}>{(name || "?")[0]}</span>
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

/* ---------------- 90s Christmas mantel ---------------- */
const LIGHT = ["#ffb347", "#e8432d", "#7fb04a", "#3fa3a8", "#ffd65a", "#ff7a59"];
const RIB = ["#6f7d2c", "#2b6670", "#d9692b", "#c99a2e", "#9c2a26"];

export function Garland({ seed = "g" }) {
  const r = rng(seed);
  const needles = [];
  for (let i = 0; i < 520; i++) {
    const x = r() * 1000, y = 26 + Math.sin(x / 90) * 4 + (r() * 16 - 8);
    const a = r() * Math.PI * 2, l = 7 + r() * 9;
    needles.push(<line key={i} x1={x} y1={y} x2={x + Math.cos(a) * l} y2={y + Math.sin(a) * l} stroke={["#1f3d22", "#2d5230", "#3b6a37", "#4c7a3a"][i % 4]} strokeWidth="2.2" strokeLinecap="round" />);
  }
  const chain = [];
  for (let x = 0; x < 1010; x += 17) {
    const y = 40 + Math.sin(x / 120) * 13;
    const ang = Math.cos(x / 120) * 13 * (180 / Math.PI) / 120;
    chain.push(<ellipse key={x} cx={x} cy={y} rx="10" ry="5.5" fill="none" stroke={x % 34 ? "#b5322b" : "#d8473a"} strokeWidth="3.6" transform={`rotate(${(x % 34 ? 0 : 90) + ang} ${x} ${y})`} />);
  }
  const lights = [];
  for (let x = 12, i = 0; x < 1000; x += 38, i++) {
    const y = 34 + Math.sin(x / 70 + 1) * 9;
    lights.push(
      <g key={x} className="lt" style={{ animationDelay: `${(i * 0.41) % 2.2}s` }}>
        <circle cx={x} cy={y + 6} r="11" fill={LIGHT[i % LIGHT.length]} opacity=".35" filter="url(#glow)" />
        <ellipse cx={x} cy={y + 6} rx="3.6" ry="5.2" fill={LIGHT[i % LIGHT.length]} />
        <rect x={x - 2.2} y={y - 1} width="4.4" height="3.5" fill="#2a2a22" />
      </g>
    );
  }
  const ribbons = [];
  for (let x = 70, i = 0; x < 1000; x += 165, i++) {
    const c = RIB[i % RIB.length], len = 70 + r() * 30, y = 30 + Math.sin(x / 90) * 4;
    ribbons.push(
      <g key={x} className="rib" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${i * 0.6}s` }}>
        <path d={`M${x} ${y} q -6 ${len * .5} -12 ${len} l 7 -4 l 4 6 q 4 -${len * .5} 1 -${len}`} fill={c} />
        <path d={`M${x} ${y} q 8 ${len * .45} 14 ${len * .9} l -6 -3 l -5 6 q -2 -${len * .45} -3 -${len * .9}`} fill={c} opacity=".9" />
        <path d={`M${x} ${y} q -16 -14 -20 0 q 6 8 20 0 q 16 -14 20 0 q -6 8 -20 0`} fill={c} />
        <circle cx={x} cy={y} r="4" fill={c} stroke="rgba(0,0,0,.25)" />
      </g>
    );
  }
  const balls = [];
  for (let x = 150, i = 0; x < 1000; x += 165, i++) {
    const y = 44 + Math.sin(x / 90) * 4;
    balls.push(<g key={x}><line x1={x} y1={y - 12} x2={x} y2={y} stroke="#7a6a3a" /><circle cx={x} cy={y + 7} r="8" fill={["#c99a2e", "#b5322b", "#2b6670"][i % 3]} /><circle cx={x - 3} cy={y + 4} r="2.2" fill="#fff" opacity=".55" /></g>);
  }
  return (
    <div className="garland" aria-hidden="true">
      <svg viewBox="0 0 1000 135" preserveAspectRatio="xMidYMin slice">
        <defs><filter id="glow" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="4" /></filter></defs>
        {ribbons}
        {needles}
        {chain}
        {balls}
        {lights}
      </svg>
    </div>
  );
}

const FELT = ["#2f6b3a", "#b5322b", "#c99a2e", "#6f7d2c", "#2b6670", "#d9692b", "#9c2a26"];
export function Banner({ text = "FELIZ NAVIDAD" }) {
  let k = 0;
  return (
    <h1 className="banner" aria-label={text}>
      {text.split(" ").map((w, wi) => (
        <span className="bw" key={wi} aria-hidden="true">
          {[...w].map((ch, i) => {
            const n = k++;
            return <span key={i} className="felt" style={{ background: FELT[n % FELT.length], transform: `rotate(${((n * 37) % 13) - 6}deg)`, animationDelay: `${(n % 5) * 0.3}s` }}>{ch}</span>;
          })}
        </span>
      ))}
    </h1>
  );
}

// Cut-out letters for a name (bigger, 90s palette)
const NAMEF = [
  { f: "Abril Fatface, serif", bg: "#f1e6d2", c: "#1d1a17" },
  { f: "Archivo Black, sans-serif", bg: "#b5322b", c: "#f1e6d2" },
  { f: "Special Elite, monospace", bg: "#2b6670", c: "#fff" },
  { f: "Permanent Marker, cursive", bg: "#e9b7b0", c: "#1d1a17" },
  { f: "Abril Fatface, serif", bg: "#c99a2e", c: "#1d1a17" },
  { f: "Archivo Black, sans-serif", bg: "#2f6b3a", c: "#f1e6d2" },
  { f: "Courier Prime, monospace", bg: "#fbf8f2", c: "#b5322b" },
];
export function CutName({ text, size = 46, seed = "n" }) {
  const r = rng(seed + text);
  return (
    <span className="cutname" aria-label={text} role="img">
      {text.split(" ").map((w, wi) => (
        <span className="w" key={wi}>
          {[...w].map((ch, i) => {
            const s = NAMEF[Math.floor(r() * NAMEF.length)];
            return <span key={i} className="l" style={{ fontSize: size, fontFamily: s.f, background: s.bg, color: s.c, transform: `rotate(${(r() * 12 - 6).toFixed(1)}deg) translateY(${(r() * 8 - 4).toFixed(0)}px)`, clipPath: torn(seed + w + i + ch, 7, 6) }}>{ch}</span>;
          })}
        </span>
      ))}
    </span>
  );
}

const SOCKS = ["stripe-g", "stripe-r", "dots", "hearts", "gingham", "stripe-t"];
export function Stocking({ name, filled, i }) {
  const v = SOCKS[i % SOCKS.length];
  const fill = { "stripe-g": "url(#sg)", "stripe-r": "url(#sr)", dots: "url(#sd)", hearts: "url(#sh)", gingham: "url(#gi)", "stripe-t": "url(#st)" }[v];
  return (
    <div className="sock" style={{ animationDelay: `${(i % 4) * 0.5}s` }}>
      <svg viewBox="0 0 70 104" aria-hidden="true">
        {filled ? (
          <g>
            <path d="M46 26 L46 2 Q46 -6 38 -4 Q32 -2 34 6" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
            <path d="M46 26 L46 2 Q46 -6 38 -4 Q32 -2 34 6" fill="none" stroke="#b5322b" strokeWidth="6" strokeDasharray="4 5" strokeLinecap="round" />
            <rect x="14" y="4" width="20" height="22" fill="#c99a2e" transform="rotate(-10 24 15)" />
            <rect x="22" y="4" width="4" height="22" fill="#b5322b" transform="rotate(-10 24 15)" />
          </g>
        ) : null}
        <path d="M14 26 L14 66 Q14 92 38 92 L54 92 Q66 92 66 80 Q66 68 52 66 L42 63 L42 26 Z" fill={fill} stroke="rgba(0,0,0,.18)" />
        <rect x="9" y="14" width="38" height="16" rx="3" fill="#f6efe2" stroke="rgba(0,0,0,.12)" />
      </svg>
      <span className="cuff">{name}</span>
    </div>
  );
}

export function SockDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <pattern id="sg" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#2f6b3a" /><rect y="6" width="10" height="4" fill="#f6efe2" /></pattern>
        <pattern id="sr" width="10" height="12" patternUnits="userSpaceOnUse"><rect width="10" height="12" fill="#b5322b" /><rect y="7" width="10" height="5" fill="#f6efe2" /></pattern>
        <pattern id="st" width="10" height="9" patternUnits="userSpaceOnUse"><rect width="10" height="9" fill="#2b6670" /><rect y="5" width="10" height="3" fill="#c99a2e" /></pattern>
        <pattern id="sd" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#f6efe2" /><circle cx="4" cy="4" r="1.6" fill="#2f6b3a" /></pattern>
        <pattern id="sh" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="#c63a33" /><circle cx="3.5" cy="3.5" r="1.3" fill="#f6efe2" /></pattern>
        <pattern id="gi" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#f6efe2" /><rect width="5" height="10" fill="rgba(181,50,43,.55)" /><rect width="10" height="5" fill="rgba(181,50,43,.55)" /></pattern>
      </defs>
    </svg>
  );
}

export function DateStamp({ text = "'26 12 24" }) {
  return <span className="datestamp">{text}</span>;
}
