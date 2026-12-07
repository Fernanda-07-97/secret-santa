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
  isabelle: { k: "blouse", c: "#1d1b17", lace: true, bowc: "#2f6b33" },
  gianfranco: { k: "sweater", c: "#25335c" },
  michelle: { k: "sweater", c: "#b8322a", stripes: "#f3ead6" },
  gino: { k: "suit", c: "#c9b48a", tie: "#9e2b25", tex: "tweed" },
  maria: { k: "blouse", c: "#25335c", pearls: true },
  pino: { k: "suit", c: "#4a5a2c", tie: "#d23b2e" },
  anna: { k: "blouse", c: "#6f7d2c", lace: true },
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
    <div className="fig" data-s={p.slug} style={{ left: `${left}%`, bottom: `${bottom}%`, width: `${width}%`, zIndex: z, "--tilt": `${tilt}deg`, "--d": `${delay}s`, "--dur": `${dur}s` }}>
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
    <svg className="ptable" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id="ging" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="#f3ead6" /><rect width="13" height="26" fill="rgba(178,50,42,.55)" /><rect width="26" height="13" fill="rgba(178,50,42,.55)" /></pattern>
      </defs>
      <path d="M90 0 L910 0 L1000 250 L0 250 Z" fill="url(#ging)" />
      <path d="M0 250 L1000 250 L990 300 L10 300 Z" fill="#8e2a22" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${10 + i * 196} 300 q 98 22 196 0`} fill="#8e2a22" />)}
    </svg>
  );
}

function Feast() {
  return (
    <svg className="pfeast" viewBox="0 0 1000 260" aria-hidden="true">
      <g filter="url(#paperedge)">
        {/* place settings along the front edge */}
        {[120, 300, 700, 880].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="228" rx="58" ry="16" fill="#f7f0e1" stroke="rgba(0,0,0,.25)" />
            <ellipse cx={x} cy="226" rx="36" ry="9" fill="none" stroke="#2f6b33" strokeWidth="3" />
            <rect x={x - 76} y="214" width="5" height="28" fill="#c9a24a" /><rect x={x + 71} y="214" width="5" height="28" fill="#c9a24a" />
          </g>
        ))}
        {/* candles */}
        {[215, 395, 605, 785].map((x, i) => (
          <g key={x}>
            <rect x={x - 18} y="196" width="36" height="10" rx="4" fill="#c9a24a" />
            <rect x={x - 5} y={i % 2 ? 70 : 50} width="10" height={i % 2 ? 128 : 148} fill="#f3e9d2" stroke="rgba(0,0,0,.15)" />
            <path className="flame" d={`M${x} ${i % 2 ? 44 : 24} q 9 15 0 24 q -9 -9 0 -24`} fill="#ffcf5a" />
          </g>
        ))}
        {/* poinsettia centerpiece + roast */}
        <ellipse cx="500" cy="206" rx="140" ry="26" fill="#e9e4d8" stroke="rgba(0,0,0,.2)" />
        <path d="M398 196 Q 408 120 500 112 Q 592 120 602 196 Z" fill="#9b5a2a" />
        <path d="M425 186 Q 445 142 500 138 Q 555 142 575 186" stroke="#c07a3a" strokeWidth="10" fill="none" />
        {[384, 404, 596, 616].map((x) => <circle key={x} cx={x} cy="204" r="11" fill="#6a2b5a" />)}
        {[0, 72, 144, 216, 288].map((a) => <path key={a} d="M500 92 l -10 -28 l 10 6 l 10 -6 z" fill="#d23b2e" transform={`rotate(${a} 500 92)`} />)}
        <circle cx="500" cy="92" r="5" fill="#e2b84a" />
        {/* ponche pot, bread basket */}
        <path d="M250 198 q 0 -50 50 -50 q 50 0 50 50 z" fill="#2c3f7a" /><rect x="244" y="194" width="112" height="10" rx="4" fill="#1d1b17" />
        <path d="M660 200 q 40 -40 90 0 z" fill="#c9a24a" /><ellipse cx="705" cy="170" rx="28" ry="12" fill="#e0b070" /><ellipse cx="690" cy="176" rx="20" ry="10" fill="#d49a5a" />
        {/* wine glasses */}
        {[170, 830].map((x) => <path key={x} d={`M${x} 140 h26 q0 30 -13 34 v24 h10 v4 h-26 v-4 h10 v-24 q-13 -4 -13 -34 z`} fill="rgba(160,40,40,.45)" stroke="rgba(0,0,0,.3)" />)}
      </g>
    </svg>
  );
}

function Room() {
  // a warm dining room behind the table: window with snow, paper tree, garland
  return (
    <svg className="proom" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">
      <g filter="url(#paperedge)">
        <rect x="380" y="40" width="240" height="250" fill="#2a3f5c" stroke="#f3ead6" strokeWidth="12" />
        <path d="M500 40 V290 M380 165 H620" stroke="#f3ead6" strokeWidth="8" />
        {[[410, 80], [460, 130], [540, 70], [590, 200], [430, 230], [560, 250], [500, 110]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4" fill="#fff" />)}
        <path d="M330 30 Q 500 90 670 30" stroke="#2f6b33" strokeWidth="18" fill="none" strokeLinecap="round" />
        {[360, 420, 500, 580, 640].map((x, i) => <circle key={x} cx={x} cy={44 + Math.sin(i) * 10} r="7" fill={i % 2 ? "#e2b84a" : "#d23b2e"} />)}
      </g>
    </svg>
  );
}

const TOP = ["gino", "maria", "pino", "anna", "michelle"];
const BACK = ["lupita", "rosa", "david", "isabelle", "ricky", "tama"];
const ENDS = ["ximena", "mariano"];
const FRONT = ["hugo", "aaron", "fer", "gianfranco", "nuno", "thiago"];

export default function InvitePoster({ people = [], date = "24 de diciembre", deadline = "12 de diciembre", onOpen, cta }) {
  const by = Object.fromEntries(people.map((p) => [p.slug, p]));
  const back = BACK.map((s) => by[s]).filter(Boolean);
  const front = FRONT.map((s) => by[s]).filter(Boolean);
  const top = TOP.map((s) => by[s]).filter(Boolean);
  const ends = ENDS.map((s) => by[s]).filter(Boolean);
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

      <div className="pcard right">
        <span>Manda tu carta<br />antes del<br />{deadline}</span>
      </div>
      <Star x={86} y={36} s={9} c="#e2b84a" r={-12} />
      <Star x={4} y={46} s={6} c="#d9693a" r={10} />
      <Star x={30} y={44} s={6} c="#7fa35a" r={8} />
      <Star x={64} y={86} s={7} c="#e2b84a" r={-6} />

      <div className="scene">
        <Room />
        {top.map((p, i) => <Figure key={p.slug} p={p} left={[6, 24.5, 43, 61.5, 80][i]} bottom={p.slug === "pino" ? 66 : 61} width={p.slug === "pino" ? 13 : 12} z={1} tilt={i % 2 ? -1.4 : 1.4} delay={-(i * .6 + .2)} dur={3 + (i % 2) * .5} />)}
        {back.map((p, i) => <Figure key={p.slug} p={p} left={13 + i * 12.4} bottom={36} width={12.2} z={2} tilt={i % 2 ? 1.6 : -1.6} delay={-(i * .7)} dur={2.8 + (i % 3) * .5} />)}
        {ends[0] ? <Figure p={ends[0]} left={-2} bottom={20} width={14.5} z={4} tilt={1.8} delay={-1.1} dur={3.1} /> : null}
        {ends[1] ? <Figure p={ends[1]} left={87.5} bottom={20} width={14.5} z={4} tilt={-1.8} delay={-2.2} dur={3.3} /> : null}
        <Table />
        <Feast />
        {front.map((p, i) => <Figure key={p.slug} p={p} left={[-1, 15.8, 32.6, 49.4, 66.2, 83][i] ?? i * 16.8} bottom={-15} width={17} z={6} tilt={i % 2 ? -1.6 : 1.6} delay={-(i * .9 + .3)} dur={3 + (i % 2) * .6} />)}
      </div>

      {onOpen ? <button className="pcta" onClick={onOpen}>{cta || "Abrir invitación"}</button> : null}
    </div>
  );
}
