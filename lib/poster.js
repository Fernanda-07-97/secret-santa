"use client";
import { CutName, torn } from "./ui";

/* Collage dinner-party invite: everyone's cut-out head on a drawn paper-cut vintage outfit around a Christmas table. */

const OUTFIT = {
  david: { k: "suit", c: "#6b4a2e", tie: "#b8322a", tex: "tweed" },
  rosa: { k: "blouse", c: "#9e2b25", lace: true, pearls: true },
  hugo: { k: "suit", c: "#25335c", bow: "#d9a63e" },
  lupita: { k: "blouse", c: "#2f6b33", lace: true },
  ximena: { k: "blouse", c: "#efe6d2", lace: true, bowc: "#b8322a" },
  aaron: { k: "sweater", c: "#5a6330" },
  mariano: { k: "suit", c: "#2c3f7a", tie: "#2f6b33", tex: "plaid" },
  ricky: { k: "suit", c: "#7a5a3a", tie: "#2f6b33", tex: "cord" },
  tama: { k: "blouse", c: "#b8322a", lace: false, tex: "plaid" },
  nuno: { k: "sweater", c: "#d9a63e" },
  thiago: { k: "sweater", c: "#2f6b33", stripes: "#b8322a" },
  fer: { k: "blouse", c: "#b8322a", lace: true, pearls: true },
};

function Body({ o, id }) {
  const fill = o.tex ? `url(#tx-${o.tex}-${id})` : o.c;
  const shoulders = "M0 92 L3 44 Q7 24 30 17 L41 13 L50 34 L59 13 L70 17 Q93 24 97 44 L100 92 Z";
  return (
    <svg viewBox="0 0 100 92" className="pbody" aria-hidden="true">
      <defs>
        <pattern id={`tx-tweed-${id}`} width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill={o.c} /><path d="M0 4 L4 0" stroke="rgba(255,255,255,.18)" strokeWidth=".8" /><path d="M0 0 L4 4" stroke="rgba(0,0,0,.2)" strokeWidth=".6" /></pattern>
        <pattern id={`tx-plaid-${id}`} width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill={o.c} /><rect x="6" width="4" height="16" fill="rgba(0,0,0,.28)" /><rect y="6" width="16" height="4" fill="rgba(0,0,0,.28)" /><rect x="13" width="1" height="16" fill="rgba(255,230,180,.5)" /><rect y="13" width="16" height="1" fill="rgba(255,230,180,.5)" /></pattern>
        <pattern id={`tx-cord-${id}`} width="3" height="10" patternUnits="userSpaceOnUse"><rect width="3" height="10" fill={o.c} /><rect width="1" height="10" fill="rgba(0,0,0,.22)" /></pattern>
      </defs>
      <g filter="url(#paperedge)">
        {o.k === "suit" ? (
          <>
            <path d="M38 14 L50 34 L62 14 L60 92 L40 92 Z" fill="#f3ead6" />
            <path d={shoulders} fill={fill} />
            <path d="M41 13 L50 34 L44 50 L33 24 Z M59 13 L50 34 L56 50 L67 24 Z" fill="rgba(0,0,0,.22)" />
            <path d="M44 14 L50 30 L56 14 Z" fill="#f3ead6" />
            {o.tie ? <path d="M48 22 L52 22 L54 60 L50 66 L46 60 Z" fill={o.tie} /> : null}
            {o.bow ? <path d="M43 18 L50 22 L57 18 L57 27 L50 23 L43 27 Z" fill={o.bow} /> : null}
            <circle cx="50" cy="72" r="1.6" fill="rgba(0,0,0,.35)" /><circle cx="50" cy="82" r="1.6" fill="rgba(0,0,0,.35)" />
          </>
        ) : o.k === "blouse" ? (
          <>
            <path d="M0 92 L3 44 Q7 24 30 17 L40 14 Q50 30 60 14 L70 17 Q93 24 97 44 L100 92 Z" fill={fill} />
            {o.lace ? <path d="M30 17 Q35 26 40 22 Q45 32 50 26 Q55 32 60 22 Q65 26 70 17 L60 14 Q50 30 40 14 Z" fill="#f7f0e1" stroke="rgba(0,0,0,.15)" strokeWidth=".6" /> : null}
            {o.pearls ? [36, 41, 46, 50, 54, 59, 64].map((x, i) => <circle key={i} cx={x} cy={28 + Math.sin((i / 6) * Math.PI) * 8} r="1.7" fill="#fbf7ee" stroke="rgba(0,0,0,.2)" strokeWidth=".4" />) : null}
            {o.bowc ? <path d="M42 24 L50 28 L58 24 L58 33 L50 29 L42 33 Z" fill={o.bowc} /> : null}
          </>
        ) : (
          <>
            <path d={shoulders.replace("L50 34", "Q50 24")} fill={o.c} />
            <path d="M36 15 Q50 32 64 15" stroke="rgba(0,0,0,.25)" strokeWidth="5" fill="none" />
            {o.stripes ? [50, 62, 74].map((y) => <rect key={y} x="0" y={y} width="100" height="5" fill={o.stripes} />) : null}
            {[10, 20, 30, 70, 80, 90].map((x) => <path key={x} d={`M${x} 50 V92`} stroke="rgba(0,0,0,.12)" strokeWidth="1" />)}
          </>
        )}
      </g>
    </svg>
  );
}

function Figure({ p, left, bottom, width, z, tilt = 0, delay = 0, dur = 3.6 }) {
  const o = OUTFIT[p.slug] || OUTFIT.aaron;
  return (
    <div className="fig" style={{ left: `${left}%`, bottom: `${bottom}%`, width: `${width}%`, zIndex: z, "--tilt": `${tilt}deg`, "--d": `${delay}s`, "--dur": `${dur}s` }}>
      <img src={`/cutouts/${p.slug}.png`} alt={p.name} />
      <Body o={o} id={p.slug} />
    </div>
  );
}

function Star({ x, y, s = 6, c = "#e2b84a", r = 0 }) {
  return (
    <svg className="pstar" style={{ left: `${x}%`, top: `${y}%`, width: `${s}%`, transform: `rotate(${r}deg)` }} viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 4 L62 36 L96 38 L69 59 L79 93 L50 73 L21 93 L31 59 L4 38 L38 36 Z" fill={c} stroke="rgba(0,0,0,.25)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M50 18 L58 40 L82 42 L63 56 L70 80 L50 66" fill="rgba(255,255,255,.18)" />
    </svg>
  );
}

function StarString({ side }) {
  const x = side === "l" ? 5 : 95;
  return (
    <div className="sstring" style={{ left: `${x}%` }} aria-hidden="true">
      <span className="wire" />
      {[6, 15, 24, 33].map((t, i) => (
        <span key={i} className="sbulb" style={{ top: `${t}%`, animationDelay: `${i * .5 + (side === "l" ? 0 : .25)}s` }}>
          <svg viewBox="0 0 100 100"><path d="M50 4 L62 36 L96 38 L69 59 L79 93 L50 73 L21 93 L31 59 L4 38 L38 36 Z" fill="#fff3c9" stroke="#e2b84a" strokeWidth="5" /></svg>
        </span>
      ))}
    </div>
  );
}

function Table() {
  return (
    <svg className="ptable" viewBox="0 0 1000 320" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="ging" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#f3ead6" /><rect width="14" height="28" fill="rgba(29,27,23,.55)" /><rect width="28" height="14" fill="rgba(29,27,23,.55)" /></pattern>
      </defs>
      <path d="M40 0 L960 0 L1000 300 L0 300 Z" fill="url(#ging)" />
      <path d="M0 300 L1000 300 L1000 320 L0 320 Z" fill="#1d1b17" opacity=".5" />
    </svg>
  );
}

function Feast() {
  return (
    <svg className="pfeast" viewBox="0 0 1000 220" aria-hidden="true">
      <g filter="url(#paperedge)">
        {/* candles */}
        {[150, 330, 680, 860].map((x, i) => (
          <g key={x}>
            <rect x={x - 22} y="176" width="44" height="12" rx="4" fill="#c9a24a" />
            <rect x={x - 6} y={i % 2 ? 40 : 20} width="12" height={i % 2 ? 140 : 160} fill="#f3e9d2" stroke="rgba(0,0,0,.15)" />
            <path d={`M${x} ${i % 2 ? 14 : -6} q 10 16 0 26 q -10 -10 0 -26`} fill="#ffcf5a" className="flame" />
          </g>
        ))}
        {/* platter with roast */}
        <ellipse cx="500" cy="190" rx="150" ry="26" fill="#e9e4d8" stroke="rgba(0,0,0,.2)" />
        <path d="M390 180 Q 400 110 500 104 Q 600 110 610 180 Z" fill="#9b5a2a" />
        <path d="M420 170 Q 440 130 500 126 Q 560 130 580 170" stroke="#c07a3a" strokeWidth="10" fill="none" />
        {[372, 395, 605, 628].map((x) => <circle key={x} cx={x} cy="188" r="12" fill="#6a2b5a" />)}
        <path d="M600 150 l 18 -40 l 10 6 l -16 38 z" fill="#f3ead6" />
        {/* pie slice */}
        <ellipse cx="770" cy="196" rx="54" ry="12" fill="#f3ead6" stroke="rgba(0,0,0,.2)" />
        <path d="M730 194 L810 186 L790 160 Z" fill="#c96a2a" /><path d="M780 166 q10 -10 20 0 q-10 6 -20 0" fill="#fffaf0" />
        {/* glasses */}
        {[250, 260].map((x, i) => <path key={i} d={`M${x + i * 20} 120 h26 q0 30 -13 34 v24 h10 v4 h-26 v-4 h10 v-24 q-13 -4 -13 -34 z`} fill="rgba(255,255,255,.55)" stroke="rgba(0,0,0,.3)" />)}
      </g>
    </svg>
  );
}

const BACK = ["hugo", "lupita", "rosa", "david", "ricky", "tama", "ximena"];
const FRONT = ["mariano", "aaron", "fer", "nuno", "thiago"];

export default function InvitePoster({ people = [], date = "24 de diciembre", deadline = "12 de diciembre", onOpen, cta }) {
  const by = Object.fromEntries(people.map((p) => [p.slug, p]));
  const back = BACK.map((s) => by[s]).filter(Boolean);
  const front = FRONT.map((s) => by[s]).filter(Boolean);
  return (
    <div className="poster2" role="img" aria-label={`Invitación: Amico Segreto, Natale 2026. ${date}.`}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="paperedge"><feTurbulence baseFrequency=".8" numOctaves="1" seed="5" /><feDisplacementMap in="SourceGraphic" scale="1.6" /></filter>
      </svg>
      <StarString side="l" />
      <StarString side="r" />

      <div className="ptag" style={{ clipPath: torn("ptag", 4, 12) }}>{date}<br />Nochebuena · 2026</div>

      <div className="ptitlebox">
        <div className="pblob" style={{ clipPath: torn("blob", 6, 18) }} />
        <div className="pt1"><CutName text="Amico" size="1em" seed="am" /> <CutName text="Segreto" size="1em" seed="se" /></div>
        <div className="pt2"><CutName text="Natale 2026" size="1em" seed="na" /></div>
      </div>

      <div className="pcard left" style={{ clipPath: "circle(50% at 50% 50%)" }}>
        <span>Intercambio<br />de regalos<br />en familia</span>
      </div>
      <div className="pcard right">
        <span>Manda tu carta<br />antes del<br />{deadline}</span>
      </div>
      <Star x={4} y={36} s={9} c="#e2b84a" r={-12} />
      <Star x={86} y={30} s={8} c="#d9693a" r={10} />
      <Star x={30} y={44} s={6} c="#7fa35a" r={8} />
      <Star x={64} y={86} s={7} c="#e2b84a" r={-6} />

      <div className="scene">
        {back.map((p, i) => <Figure key={p.slug} p={p} left={-0.5 + i * 14.2} bottom={33} width={15.5} z={2} tilt={(i % 2 ? 3 : -3)} delay={-(i * .7)} dur={3.2 + (i % 3) * .5} />)}
        <Table />
        <Feast />
        {front.map((p, i) => <Figure key={p.slug} p={p} left={-1.5 + i * 20.6} bottom={-14} width={20} z={6} tilt={(i % 2 ? -3 : 3)} delay={-(i * .9 + .3)} dur={3.4 + (i % 2) * .6} />)}
      </div>

      {onOpen ? <button className="pcta" onClick={onOpen}>{cta || "Abrir invitación"}</button> : null}
    </div>
  );
}
