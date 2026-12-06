"use client";
import { lines } from "./api";

const COLORS = ["#ff3b4f", "#ffc23d", "#3fb6ff", "#4fd17f", "#ff6fae", "#ff8a2a", "#a98bff"];

export function Lights({ count = 22 }) {
  return (
    <div className="lights" aria-hidden="true">
      <svg className="wire" viewBox="0 0 100 10" preserveAspectRatio="none">
        <path d="M0 2 Q 5 9 10 3 T 20 3 T 30 3 T 40 3 T 50 3 T 60 3 T 70 3 T 80 3 T 90 3 T 100 3" stroke="#2f3b33" strokeWidth=".5" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="bulb" style={{ "--c": COLORS[i % COLORS.length], "--d": `${(i * 0.37) % 1.6}s` }} />
      ))}
    </div>
  );
}

export function Header({ title, children }) {
  const flakes = [8, 22, 41, 57, 73, 88];
  return (
    <header className="top">
      <Lights />
      {flakes.map((l, i) => (
        <span key={i} className="flake" aria-hidden="true" style={{ left: `${l}%`, top: `${(i * 23) % 60}px`, animationDelay: `${-i * 1.4}s` }}>❄</span>
      ))}
      <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
        <h1>{title}</h1>
        {children}
      </div>
    </header>
  );
}

export function confetti(n = 90) {
  if (typeof window === "undefined") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = document.createElement("div");
  box.className = "confetti-box";
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 4600);
  for (let i = 0; i < n; i++) {
    const el = document.createElement("span");
    el.className = "confetti";
    el.style.left = Math.random() * 100 + "vw";
    el.style.background = COLORS[i % COLORS.length];
    el.style.borderRadius = i % 3 === 0 ? "50%" : "2px";
    el.style.setProperty("--x", (Math.random() * 200 - 100) + "px");
    el.style.animationDuration = 1.8 + Math.random() * 1.8 + "s";
    el.style.animationDelay = Math.random() * 0.5 + "s";
    box.appendChild(el);
  }
}

function Item({ text }) {
  const parts = text.split(/(https:\/\/\S+)/g);
  return (
    <li>
      {parts.map((p, i) =>
        p.startsWith("https://") ? (
          <a key={i} href={p} target="_blank" rel="noopener noreferrer">ver enlace</a>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </li>
  );
}

export function Letter({ to, from, text }) {
  return (
    <div className="letter">
      <div className="salute">{to}</div>
      <ul>{lines(text).map((l, i) => <Item key={i} text={l} />)}</ul>
      {from ? <div className="sign">Con cariño, {from}</div> : null}
    </div>
  );
}

export function Envelope({ open, stamp, onClick, peek, initial, label }) {
  return (
    <>
      <button type="button" className={`env ${open ? "open" : ""} ${stamp ? "stamp" : ""}`} onClick={onClick} aria-expanded={!!open} aria-label={label}>
        <span className="back" />
        <span className="peek">{lines(peek).slice(0, 4).map((l, i) => <div key={i}>• {l.replace(/https:\/\/\S+/g, "enlace")}</div>)}</span>
        <span className="front" />
        <span className="flap" />
        <span className="seal">{initial}</span>
      </button>
      <div className="env-label">{label}</div>
    </>
  );
}

export function Gift({ opened, onOpen, name, colors = ["#d7263d", "#ffc23d"], hint = "¡Toca el regalo para abrirlo!" }) {
  return (
    <div className="giftzone">
      <button type="button" className={`gift ${opened ? "opened" : "wiggle"}`} style={{ "--box": colors[0], "--rib": colors[1] }} onClick={onOpen} aria-label={opened ? `Te tocó ${name}` : "Abrir regalo"}>
        <span className="reveal">{opened ? name : ""}</span>
        <span className="lid"><span className="bow" /></span>
        <span className="base" />
      </button>
      {!opened && hint ? <div className="tap">{hint}</div> : null}
    </div>
  );
}
