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
const BEAT = 0.36; // slow, unhurried tempo
// chords per bar (4 beats each): C C C C F C D7 G7 | C C C C F C G7 C
const CH = { C: [261.63, 329.63, 392.0], F: [261.63, 349.23, 440.0], D7: [293.66, 369.99, 523.25], G7: [246.94, 349.23, 392.0] };
const BARS = ["C", "C", "C", "C", "F", "C", "D7", "G7", "C", "C", "C", "C", "F", "C", "G7", "C"];
const BASS = { C: 130.81, F: 87.31, D7: 73.42, G7: 98.0 };

function reverb(ctx) {
  const len = ctx.sampleRate * 2.6, ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
  const conv = ctx.createConvolver(); conv.buffer = ir; return conv;
}
// a warm music-box / celesta voice: soft attack, gentle decay, a touch of sparkle
function note(ctx, out, f, t, len, vol = .22) {
  const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2600; lp.connect(out);
  [[1, 1], [2, .28], [3, .08], [4.01, .05]].forEach(([m, a]) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = f * m;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * a, t + .018);
    g.gain.exponentialRampToValueAtTime(.0001, t + Math.max(.9, len * 2.4) / Math.sqrt(m));
    o.connect(g).connect(lp); o.start(t); o.stop(t + 3);
  });
}
function pad(ctx, out, freqs, t, len) {
  freqs.forEach((f) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle"; o.frequency.value = f / 2;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.035, t + .25); g.gain.linearRampToValueAtTime(.025, t + len * .7); g.gain.linearRampToValueAtTime(0, t + len + .2);
    o.connect(g).connect(out); o.start(t); o.stop(t + len + .3);
  });
}
function shake(ctx, out, noise, t, a) {
  const s = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noise; bp.type = "bandpass"; bp.frequency.value = 6500; bp.Q.value = 1.2;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .22);
  s.connect(bp).connect(g).connect(out); s.start(t); s.stop(t + .25);
}

function play(ctx) {
  const out = ctx.createGain(); out.gain.value = .8; out.connect(ctx.destination);
  const wet = ctx.createGain(); wet.gain.value = .35; const rv = reverb(ctx); out.connect(rv).connect(wet).connect(ctx.destination);
  const noise = ctx.createBuffer(1, ctx.sampleRate * .3, ctx.sampleRate);
  const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  let t = ctx.currentTime + .1;
  const start = t;
  for (const [f, b] of SONG) { note(ctx, out, f, t, b * BEAT); t += b * BEAT; }
  BARS.forEach((c, i) => {
    const bt = start + i * 4 * BEAT;
    pad(ctx, out, CH[c], bt, 4 * BEAT);
    note(ctx, out, BASS[c], bt, BEAT * 2, .16); note(ctx, out, BASS[c] * 1.5, bt + 2 * BEAT, BEAT * 2, .12);
    for (let k = 0; k < 4; k++) shake(ctx, out, noise, bt + k * BEAT, k % 2 ? .025 : .045);
  });
  // a final soft chime
  note(ctx, out, 1046.5, t, 2, .12);
  return { out, end: t + 2 };
}

export default function Jingle({ words = { stop: "Silenciar música", play: "Tocar Jingle Bells" }, active = true }) {
  const ctxRef = useRef(null), songRef = useRef(null);
  const activeRef = useRef(active);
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
      if (e.target.closest && e.target.closest(".jbtn, .leave")) return;
      if (!activeRef.current) return;
      cleanup(); start();
    };
    // try to start right away too (some browsers allow it)
    try {
      const ctx = ctxRef.current || (ctxRef.current = new (window.AudioContext || window.webkitAudioContext)());
      if (ctx.state === "running" && activeRef.current) { cleanup(); start(); }
    } catch {}
    const cleanup = () => ["pointerdown", "keydown"].forEach((ev) => window.removeEventListener(ev, first));
    ["pointerdown", "keydown"].forEach((ev) => window.addEventListener(ev, first));
    return cleanup;
  }, []);

  // the song belongs to the invitation: leaving it fades the music out
  useEffect(() => { activeRef.current = active; if (!active && songRef.current) stop(); }, [active]);

  function toggle() {
    if (playing) { stop(); setOn(false); try { localStorage.setItem("jingle-off", "1"); } catch {} return; }
    setOn(true); try { localStorage.removeItem("jingle-off"); } catch {}
    start();
  }

  return (
    <button className={`jbtn ${playing ? "on" : ""} ${hint && on ? "hint" : ""}`} onClick={toggle} aria-label={playing ? words.stop : words.play} title={playing ? words.stop : words.play}>
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path d="M20 6 Q11 7 11 18 L11 25 L7 30 L33 30 L29 25 L29 18 Q29 7 20 6z" fill="#e2b84a" stroke="#1d1b17" strokeWidth="2" />
        <circle cx="20" cy="33" r="3.4" fill="#e2b84a" stroke="#1d1b17" strokeWidth="2" />
        <path d="M17 6 q3 -4 6 0" stroke="#1d1b17" strokeWidth="2" fill="none" />
        {on ? null : <path d="M6 6 L34 34" stroke="#d23b2e" strokeWidth="3.4" strokeLinecap="round" />}
      </svg>
    </button>
  );
}
