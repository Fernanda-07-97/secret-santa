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
  { f: "Abril Fatface, serif", bg: "#fbf6ec", c: "#2b2a26" },
  { f: "Archivo Black, sans-serif", bg: "#1f4a3a", c: "#fbf6ec" },
  { f: "DM Serif Display, serif", bg: "#b23a30", c: "#fbf6ec" },
  { f: "Bowlby One, sans-serif", bg: "#e7b4ad", c: "#2b2a26" },
  { f: "Abril Fatface, serif", bg: "#c59a45", c: "#2b2a26" },
  { f: "Archivo Black, sans-serif", bg: "#fbf6ec", c: "#b23a30" },
  { f: "DM Serif Display, serif", bg: "#2b4a8b", c: "#fbf6ec" },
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
      <path d="M22 118 C 40 60, 90 18, 150 22 C 168 24, 182 40, 178 58 C 160 46, 140 50, 128 72 C 118 92, 120 108, 124 118 Z" fill="#b23a30" />
      <path d="M8 112 L 196 104 L 194 140 L 12 146 Z" fill="#fbf6ec" />
      <circle cx="178" cy="62" r="20" fill="#fbf6ec" />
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

/* ---------------- Vintage ornament header ---------------- */
function OrnDefs() {
  return (
    <defs>
      <filter id="paint" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3" result="t" />
        <feDisplacementMap in="SourceGraphic" in2="t" scale="3.2" />
      </filter>
      <filter id="soft" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="5" /></filter>
      <radialGradient id="shine" cx="35%" cy="30%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity=".38" /><stop offset=".45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".18" /></radialGradient>
      <pattern id="o-wave" width="44" height="26" patternUnits="userSpaceOnUse">
        <rect width="44" height="26" fill="#fbf6ec" />
        <path d="M-4 4 Q7 -2 18 4 T40 4 T62 4" stroke="#1f4a3a" strokeWidth="6" fill="none" />
        <path d="M-4 12 Q7 6 18 12 T40 12 T62 12" stroke="#e7b4ad" strokeWidth="5" fill="none" />
        <path d="M-4 19 Q7 13 18 19 T40 19 T62 19" stroke="#c59a45" strokeWidth="3" fill="none" />
      </pattern>
      <pattern id="o-check" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#f4ecdd" /><rect width="9" height="9" fill="#1f4a3a" /><rect x="9" y="9" width="9" height="9" fill="#1f4a3a" /></pattern>
      <pattern id="o-stars" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#2b4a8b" /><path d="M8 4 L9.4 8.6 L14 10 L9.4 11.4 L8 16 L6.6 11.4 L2 10 L6.6 8.6 Z" fill="#d9b25a" /><circle cx="23" cy="22" r="1.6" fill="#d9b25a" /></pattern>
      <pattern id="o-scallop" width="20" height="14" patternUnits="userSpaceOnUse"><rect width="20" height="14" fill="#e7b4ad" /><path d="M0 0 Q5 9 10 0 Q15 9 20 0" stroke="#fbf6ec" strokeWidth="2" fill="none" /><circle cx="10" cy="8" r="1" fill="#c59a45" /></pattern>
      <pattern id="o-floral" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#b23a30" /><g fill="#f2d6d0"><circle cx="12" cy="12" r="3" /><circle cx="8" cy="10" r="3" /><circle cx="16" cy="10" r="3" /><circle cx="10" cy="16" r="3" /><circle cx="14" cy="16" r="3" /></g><circle cx="12" cy="13" r="2" fill="#c59a45" /><path d="M20 24 q8 -4 12 4 q-8 4 -12 -4z" fill="#1f4a3a" /><circle cx="32" cy="34" r="2" fill="#f2d6d0" /></pattern>
      <pattern id="o-ribbed" width="12" height="20" patternUnits="userSpaceOnUse"><rect width="12" height="20" fill="#1f4a3a" /><rect x="5" width="2" height="20" fill="#c59a45" /><circle cx="2" cy="10" r="1.3" fill="#e7b4ad" /></pattern>
      <pattern id="o-cream" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#f4ecdd" /><circle cx="8" cy="8" r="1.4" fill="#c59a45" /></pattern>
    </defs>
  );
}

const SHAPES = {
  round: "M0 0 C 26 0, 40 18, 40 40 C 40 62, 22 78, 0 78 C -22 78, -40 62, -40 40 C -40 18, -26 0, 0 0 Z",
  onion: "M0 0 C 26 10, 46 38, 40 62 C 34 80, 12 88, 0 102 C -12 88, -34 80, -40 62 C -46 38, -26 10, 0 0 Z",
  drop: "M0 0 C 20 22, 28 60, 22 92 C 16 112, 6 122, 0 136 C -6 122, -16 112, -22 92 C -28 60, -20 22, 0 0 Z",
  finial: "M0 0 C 18 6, 22 24, 14 34 C 30 40, 32 66, 16 76 C 26 82, 22 100, 0 120 C -22 100, -26 82, -16 76 C -32 66, -30 40, -14 34 C -22 24, -18 6, 0 0 Z",
};

function Ornament({ x, len, shape, fill, delay, bow }) {
  const y = len;
  return (
    <g className="orn" style={{ animationDelay: `${delay}s` }}>
      <path d={`M${x} 18 C ${x + 6} ${18 + len * .3}, ${x - 6} ${18 + len * .6}, ${x} ${y}`} stroke="#b23a30" strokeWidth="1.6" fill="none" strokeDasharray="3 3" />
      <path d={`M${x} 18 C ${x + 6} ${18 + len * .3}, ${x - 6} ${18 + len * .6}, ${x} ${y}`} stroke="#fbf6ec" strokeWidth="1.6" fill="none" strokeDasharray="3 3" strokeDashoffset="3" />
      <g transform={`translate(${x} ${y + 10})`} filter="url(#paint)">
        <path d={SHAPES[shape]} fill={fill} stroke="#2b2a26" strokeWidth="1.2" strokeOpacity=".35" />
        <path d={SHAPES[shape]} fill="url(#shine)" />
        {bow ? <g fill="#b23a30"><path d="M0 40 C -14 26, -26 34, -20 44 C -16 50, -6 46, 0 40 Z" /><path d="M0 40 C 14 26, 26 34, 20 44 C 16 50, 6 46, 0 40 Z" /><path d="M0 40 l -8 22 l 5 -2 l 3 4 z" /><path d="M0 40 l 8 22 l -5 -2 l -3 4 z" /><circle cx="0" cy="41" r="4" /></g> : null}
        <rect x="-10" y="-12" width="20" height="13" rx="2" fill="#c59a45" />
        <path d="M-10 -8 h20 M-10 -4 h20" stroke="#8a6a2a" strokeWidth="1" />
      </g>
    </g>
  );
}

const BULBS = ["#d9b25a", "#b23a30", "#e7b4ad", "#4f6f4f", "#2b4a8b"];
export function Garland() {
  const wire = "M0 14 Q 55 34 110 16 T 220 16 T 330 16 T 440 16 T 550 16 T 660 16 T 770 16 T 880 16 T 990 16 T 1100 16";
  const orns = [
    { x: 70, len: 70, shape: "round", fill: "url(#o-wave)" },
    { x: 190, len: 40, shape: "onion", fill: "url(#o-floral)" },
    { x: 300, len: 86, shape: "drop", fill: "url(#o-stars)" },
    { x: 415, len: 52, shape: "round", fill: "url(#o-scallop)" },
    { x: 520, len: 30, shape: "round", fill: "url(#o-check)" },
    { x: 625, len: 66, shape: "round", fill: "url(#o-cream)", bow: true },
    { x: 735, len: 40, shape: "finial", fill: "url(#o-ribbed)" },
    { x: 845, len: 78, shape: "onion", fill: "url(#o-stars)" },
    { x: 950, len: 44, shape: "drop", fill: "url(#o-floral)" },
    { x: 1050, len: 70, shape: "round", fill: "url(#o-check)" },
  ];
  const bulbs = [];
  for (let i = 0, x = 20; x < 1100; x += 44, i++) {
    const y = 16 + Math.abs(Math.sin((x / 110) * Math.PI)) * 9;
    const c = BULBS[i % BULBS.length];
    bulbs.push(
      <g key={x} className="bulb" style={{ animationDelay: `${(i * .37) % 2.6}s` }}>
        <circle cx={x} cy={y + 9} r="10" fill={c} opacity=".35" filter="url(#soft)" />
        <rect x={x - 2.5} y={y - 1} width="5" height="4" fill="#2b2a26" />
        <ellipse cx={x} cy={y + 8} rx="3.6" ry="5.4" fill={c} />
      </g>
    );
  }
  return (
    <div className="deck" aria-hidden="true">
      <svg viewBox="0 0 1100 210">
        <OrnDefs />
        {orns.map((o, i) => <Ornament key={i} {...o} delay={i * .45} />)}
        <path d={wire} stroke="#2f3a2f" strokeWidth="1.6" fill="none" />
        {bulbs}
      </svg>
    </div>
  );
}

export function Banner({ text = "FELIZ NAVIDAD", sub = "Intercambio familiar · 24 de diciembre" }) {
  return (
    <div className="titlewrap">
      <h1 className="title">{text.split(" ").map((w, i) => <span key={i} style={{ display: "block" }}>{w}</span>)}</h1>
      {sub ? <div className="tsub">{sub}</div> : null}
    </div>
  );
}

// Cut-out letters for a name
const NAMEF = [
  { f: "Abril Fatface, serif", bg: "#fbf6ec", c: "#2b2a26" },
  { f: "Archivo Black, sans-serif", bg: "#b23a30", c: "#fbf6ec" },
  { f: "DM Serif Display, serif", bg: "#1f4a3a", c: "#fbf6ec" },
  { f: "Bowlby One, sans-serif", bg: "#e7b4ad", c: "#2b2a26" },
  { f: "Abril Fatface, serif", bg: "#c59a45", c: "#2b2a26" },
  { f: "Archivo Black, sans-serif", bg: "#2b4a8b", c: "#fbf6ec" },
  { f: "DM Serif Display, serif", bg: "#fbf6ec", c: "#b23a30" },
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

const SOCKS = ["s-check", "s-wave", "s-stars", "s-scallop", "s-ribbed", "s-floral"];
export function Stocking({ name, filled, i }) {
  const v = SOCKS[i % SOCKS.length];
  return (
    <div className="sock" style={{ animationDelay: `${(i % 4) * 0.5}s` }}>
      <svg viewBox="0 0 70 104" aria-hidden="true">
        {filled ? (
          <g>
            <path d="M46 26 L46 2 Q46 -6 38 -4 Q32 -2 34 6" fill="none" stroke="#fbf6ec" strokeWidth="6" strokeLinecap="round" />
            <path d="M46 26 L46 2 Q46 -6 38 -4 Q32 -2 34 6" fill="none" stroke="#b23a30" strokeWidth="6" strokeDasharray="4 5" strokeLinecap="round" />
            <rect x="14" y="4" width="20" height="22" fill="#c59a45" stroke="#2b2a26" strokeWidth="1" transform="rotate(-10 24 15)" />
            <rect x="22" y="4" width="4" height="22" fill="#b23a30" transform="rotate(-10 24 15)" />
          </g>
        ) : null}
        <path d="M14 26 L14 66 Q14 92 38 92 L54 92 Q66 92 66 80 Q66 68 52 66 L42 63 L42 26 Z" fill={`url(#${v})`} stroke="#2b2a26" strokeWidth="1.4" />
        <rect x="9" y="14" width="38" height="16" rx="3" fill="#fbf6ec" stroke="#2b2a26" strokeWidth="1.4" />
      </svg>
      <span className="cuff">{name}</span>
    </div>
  );
}

export function SockDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <pattern id="s-check" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#f4ecdd" /><rect width="5" height="5" fill="#1f4a3a" /><rect x="5" y="5" width="5" height="5" fill="#1f4a3a" /></pattern>
        <pattern id="s-wave" width="20" height="12" patternUnits="userSpaceOnUse"><rect width="20" height="12" fill="#b23a30" /><path d="M-2 6 Q3 2 8 6 T18 6 T28 6" stroke="#fbf6ec" strokeWidth="2.6" fill="none" /></pattern>
        <pattern id="s-stars" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#2b4a8b" /><path d="M5 2 L5.8 4.6 L8.4 5.4 L5.8 6.2 L5 8.8 L4.2 6.2 L1.6 5.4 L4.2 4.6 Z" fill="#d9b25a" /></pattern>
        <pattern id="s-scallop" width="10" height="8" patternUnits="userSpaceOnUse"><rect width="10" height="8" fill="#e7b4ad" /><path d="M0 0 Q2.5 5 5 0 Q7.5 5 10 0" stroke="#fbf6ec" strokeWidth="1.2" fill="none" /></pattern>
        <pattern id="s-ribbed" width="8" height="10" patternUnits="userSpaceOnUse"><rect width="8" height="10" fill="#1f4a3a" /><rect x="3" width="1.6" height="10" fill="#c59a45" /></pattern>
        <pattern id="s-floral" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#f4ecdd" /><circle cx="7" cy="7" r="2.2" fill="#b23a30" /><circle cx="7" cy="7" r="0.9" fill="#c59a45" /><circle cx="1" cy="1" r="1" fill="#4f6f4f" /></pattern>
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

export function Typewriter({ value, onChange, placeholder, label = "Mis deseos" }) {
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
        <span>Enter = nuevo renglón (ding)</span>
        <button type="button" className="paper" onClick={toggle} aria-pressed={sound}>{sound ? "Sonido: sí" : "Sonido: no"}</button>
      </div>
    </>
  );
}
