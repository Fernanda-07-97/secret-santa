"use client";
import { useEffect, useRef, useState } from "react";

/* "Jingle Bells" chorus (James Lord Pierpont, 1857, public domain), played with Web Audio:
   bell-like tones plus a soft sleigh-bell shake. Browsers only allow sound after the first
   tap or key press, so it starts on the visitor's first interaction (or the bell button). */
const E = 659.25, F = 698.46, G = 783.99, C = 523.25, D = 587.33, G3 = 392.0;
const SONG = [
  [E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2], [E, 1], [G, 1], [C, 1.5], [D, .5], [E, 4],
  [F, 1], [F, 1], [F, 1.5], [F, .5], [F, 1], [E, 1], [E, 1], [E, .5], [E, .5], [E, 1], [D, 1], [D, 1], [E, 1], [D, 2], [G, 2],
  [E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2], [E, 1], [G, 1], [C, 1.5], [D, .5], [E, 4],
  [F, 1], [F, 1], [F, 1.5], [F, .5], [F, 1], [E, 1], [E, 1], [E, .5], [E, .5], [G, 1], [G, 1], [F, 1], [D, 1], [C, 4],
];
const BEAT = 0.23;

function bell(ctx, out, f, t, len) {
  [[1, .5], [2.76, .14], [5.4, .05]].forEach(([m, a]) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = f * m;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .008);
    g.gain.exponentialRampToValueAtTime(.0001, t + Math.max(.35, len * 1.6) / (m > 1 ? 2 : 1));
    o.connect(g).connect(out); o.start(t); o.stop(t + 2);
  });
}
function shake(ctx, out, noise, t, a) {
  const s = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noise; hp.type = "highpass"; hp.frequency.value = 7000;
  g.gain.setValueAtTime(a, t); g.gain.exponentialRampToValueAtTime(.0001, t + .09);
  s.connect(hp).connect(g).connect(out); s.start(t); s.stop(t + .1);
}

function play(ctx) {
  const out = ctx.createGain(); out.gain.value = .32; out.connect(ctx.destination);
  const noise = ctx.createBuffer(1, ctx.sampleRate * .12, ctx.sampleRate);
  const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  let t = ctx.currentTime + .08;
  const start = t;
  for (const [f, b] of SONG) { bell(ctx, out, f, t, b * BEAT); t += b * BEAT; }
  for (let s = start, i = 0; s < t; s += BEAT / 2, i++) shake(ctx, out, noise, s, i % 2 ? .05 : .11);
  // a low "oom-pah" under each bar
  for (let s = start, i = 0; s < t - BEAT; s += BEAT * 2, i++) bell(ctx, out, i % 2 ? G3 : C / 2, s, BEAT);
  return { out, end: t };
}

export default function Jingle() {
  const ctxRef = useRef(null), songRef = useRef(null);
  const [on, setOn] = useState(true), [playing, setPlaying] = useState(false), [hint, setHint] = useState(true);

  function stop() {
    const s = songRef.current, ctx = ctxRef.current;
    if (s && ctx) { s.out.gain.setTargetAtTime(0, ctx.currentTime, .05); setTimeout(() => s.out.disconnect(), 400); }
    songRef.current = null; setPlaying(false);
  }
  function start() {
    try {
      const ctx = ctxRef.current || (ctxRef.current = new (window.AudioContext || window.webkitAudioContext)());
      ctx.resume();
      const s = play(ctx); songRef.current = s; setPlaying(true); setHint(false);
      setTimeout(() => { if (songRef.current === s) { songRef.current = null; setPlaying(false); } }, (s.end - ctx.currentTime) * 1000 + 600);
    } catch {}
  }

  useEffect(() => {
    let muted = false;
    try { muted = localStorage.getItem("jingle-off") === "1"; } catch {}
    setOn(!muted);
    if (muted) return;
    const first = (e) => {
      if (e.target.closest && e.target.closest(".jbtn")) return;
      cleanup(); start();
    };
    const cleanup = () => ["pointerdown", "keydown"].forEach((ev) => window.removeEventListener(ev, first));
    ["pointerdown", "keydown"].forEach((ev) => window.addEventListener(ev, first));
    return cleanup;
  }, []);

  function toggle() {
    if (playing) { stop(); setOn(false); try { localStorage.setItem("jingle-off", "1"); } catch {} return; }
    setOn(true); try { localStorage.removeItem("jingle-off"); } catch {}
    start();
  }

  return (
    <button className={`jbtn ${playing ? "on" : ""} ${hint && on ? "hint" : ""}`} onClick={toggle} aria-label={playing ? "Silenciar música" : "Tocar Jingle Bells"} title={playing ? "Silenciar" : "Jingle Bells"}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M20 6 Q11 7 11 18 L11 25 L7 30 L33 30 L29 25 L29 18 Q29 7 20 6z" fill="#e2b84a" stroke="#1d1b17" strokeWidth="2" />
        <circle cx="20" cy="33" r="3.4" fill="#e2b84a" stroke="#1d1b17" strokeWidth="2" />
        <path d="M17 6 q3 -4 6 0" stroke="#1d1b17" strokeWidth="2" fill="none" />
        {on ? null : <path d="M6 6 L34 34" stroke="#d23b2e" strokeWidth="3.4" strokeLinecap="round" />}
      </svg>
    </button>
  );
}
