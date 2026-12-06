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
