"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { rpc, lines } from "../../../lib/api";
import { Scrap, LetterBody, Cutout, Garland, Banner, CutName, Stocking, SockDefs, DateStamp } from "../../../lib/ui";

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};

export default function Participant() {
  const { token } = useParams();
  const [me, setMe] = useState(null);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [justSent, setJustSent] = useState(false);
  const [popup, setPopup] = useState(false);

  async function load() {
    try {
      const d = await rpc("me", { p_token: token });
      setMe(d); setError("");
      if (d.drawn && d.giftee && !store.get("seen-" + token)) setPopup(true);
    } catch (e) {
      setError(e.code === "not_found" ? "Este link no es válido. Pídele a Fer tu link personal." : "No pudimos cargar tu página. Intenta otra vez en un momento.");
    }
  }

  useEffect(() => {
    load();
    const d = store.get("wish-" + token); if (d) setDraft(d);
  }, [token]);

  useEffect(() => {
    document.body.style.overflow = popup ? "hidden" : "";
  }, [popup]);

  function edit(v) { setDraft(v); setConfirming(false); store.set("wish-" + token, v); }
  function closePopup() { setPopup(false); store.set("seen-" + token, "1"); }

  async function submit() {
    setBusy(true); setMsg("");
    try {
      await rpc("submit_wishlist", { p_token: token, p_wishlist: draft });
      store.del("wish-" + token);
      setJustSent(true);
      await load();
    } catch (e) {
      setMsg(e.code === "already_submitted" ? "Tu carta ya estaba enviada." : e.code === "empty" ? "Escribe al menos un deseo." : "No se pudo mandar. Intenta otra vez.");
      await load();
    }
    setBusy(false); setConfirming(false);
  }

  if (error || !me) {
    return (
      <main className="wrap">
        <Garland />
        <Banner />
        <Scrap seed="load" tone="white" rotate={-1}>
          <p className={error ? "err center" : "note center"}>{error || "Cargando…"}</p>
        </Scrap>
      </main>
    );
  }

  const submitted = !!me.wishlist_at;
  const done = (me.progress || []).filter((p) => p.done).length;
  const total = (me.progress || []).length;
  const g = me.giftee;
  const count = lines(draft).length;

  return (
    <>
      <SockDefs />
      <Garland />
      <main className="wrap">
        <Banner text={me.drawn ? "NOCHE BUENA" : "FELIZ NAVIDAD"} />

        {me.drawn && g ? (
          <Scrap seed="invite" tone="gingham" rotate={-1.5} jag={3} tapes={[{ c: "orange", s: { top: -12, left: "38%", transform: "rotate(-4deg)" } }]}>
            <Scrap seed="invite-in" tone="white" rotate={2} style={{ padding: "24px 22px" }}>
              <p className="type" style={{ margin: 0 }}>Querid@ {me.name}:</p>
              <p className="big" style={{ margin: "8px 0" }}>Estás invitad@ al intercambio</p>
              <p className="marker red-ink" style={{ fontSize: 24, margin: "0 0 6px" }}>{me.event_date || "24 de diciembre"}</p>
              {me.note ? <p className="type" style={{ margin: 0 }}>{me.note}</p> : null}
              <p className="type" style={{ margin: "10px 0 0" }}>Trae tu regalo envuelto. Shh, nadie debe saber a quién le tocaste.</p>
              <div className="row" style={{ marginTop: 18 }}>
                <button onClick={() => setPopup(true)}>Ver a quién me tocó</button>
              </div>
            </Scrap>
          </Scrap>
        ) : (
          <Scrap seed="hello" tone="gingham" rotate={-2} jag={3} tapes={[{ c: "orange", s: { top: -12, left: "12%", transform: "rotate(-6deg)" } }]}>
            <Scrap seed="hello-in" tone="white" rotate={3} style={{ padding: "20px 22px", maxWidth: 520 }}>
              <p className="big" style={{ marginBottom: 10 }}>¡Hola,</p>
              <CutName text={me.name + "!"} size={40} />
              <p className="marker red-ink" style={{ fontSize: 22, margin: "8px 0 0" }}>¿Qué te gustaría que te trajera Santa?</p>
            </Scrap>
          </Scrap>
        )}

        {!submitted ? (
          <>
            <Scrap seed="rules" tone="kraft" rotate={1.2} tapes={[{ c: "blue", s: { top: -10, right: 20, transform: "rotate(5deg)" } }]}>
              <p className="type" style={{ margin: 0 }}>Escribe un deseo por renglón (puedes pegar links). Solo la puedes mandar <b>una vez</b>: después ya no se puede cambiar, así quien te regale compra con calma.</p>
            </Scrap>
            <Scrap seed="letter" tone="notebook" rotate={-0.6} jag={1.6} className="notebook" tapes={[{ c: "beige", s: { top: -12, left: -18, transform: "rotate(-30deg)" } }, { c: "beige", s: { top: -12, right: -18, transform: "rotate(28deg)" } }]}>
              <div className="letter">
                <div className="salute">Querido Santa Secreto:</div>
                <div>Este año me encantaría…</div>
                <textarea aria-label="Mis deseos" value={draft} onChange={(e) => edit(e.target.value)} maxLength={5000}
                  placeholder={"un libro de recetas\nunos calcetines calientitos\nhttps://..."} />
                <div className="sign">Con cariño, {me.name}</div>
              </div>
            </Scrap>
            <div className="center">
              {!confirming ? (
                <button disabled={!count || busy} onClick={() => setConfirming(true)}>Mandar mi carta</button>
              ) : (
                <div className="row" style={{ justifyContent: "center" }}>
                  <button disabled={busy} onClick={submit}>{busy ? "Mandando…" : `Sí, mandar ${count} ${count === 1 ? "deseo" : "deseos"}`}</button>
                  <button className="paper" disabled={busy} onClick={() => setConfirming(false)}>Seguir escribiendo</button>
                </div>
              )}
              {confirming ? <p className="note">¿Segur@? Después ya no la podrás cambiar.</p> : null}
              {msg ? <p className="err">{msg}</p> : null}
            </div>
          </>
        ) : (
          <Scrap seed="sent" tone="notebook" rotate={0.8} jag={1.6} className="notebook" tapes={[{ c: "red", s: { top: -12, left: "40%", transform: "rotate(-3deg)" } }]}>
            <div style={{ position: "absolute", right: -4, bottom: -10, zIndex: 4 }}><span className={`stamp ${justSent ? "pop" : ""}`}>ENVIADA</span></div>
            <LetterBody text={me.wishlist} from={me.name} />
          </Scrap>
        )}

        {!me.drawn ? (
          <Scrap seed="progress" tone="pink" rotate={-1} tapes={[{ c: "blue", s: { top: -12, left: 24, transform: "rotate(-4deg)" } }]}>
            <p className="h">Van {done} de {total} cartas</p>
            <p className="type" style={{ margin: 0 }}>Cuando lleguen todas, se hace el sorteo y te mandamos un correo con tu invitación y tu persona secreta.</p>
            <div className="mantel">
              <div className="socks">{(me.progress || []).map((p, i) => <Stocking key={i} i={i} name={p.name.replace(/^Abuel(it)?[oa] /, "")} filled={p.done} />)}</div>
            </div>
            <p className="note" style={{ margin: "8px 0 0" }}>Las botas con regalito ya mandaron su carta.</p>
          </Scrap>
        ) : null}
      </main>

      {popup && g ? (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={`Te tocó ${g.name}`} onClick={(e) => e.target === e.currentTarget && closePopup()}>
          <div className="pop">
            <button className="paper close" onClick={closePopup}>Cerrar</button>
            <Scrap seed="pop" tone="white" jag={2.6} tapes={[{ c: "orange", s: { top: -12, left: "30%", transform: "rotate(-5deg)" } }]} style={{ paddingTop: 40 }}>
              <p className="marker center" style={{ fontSize: 22, margin: 0 }}>Te tocó regalarle a…</p>
              <div style={{ margin: "14px 0 18px" }}><div className="photo-frame"><Cutout slug={g.slug} name={g.name} /><DateStamp /></div></div>
              <div className="center"><CutName text={g.name} size={48} seed="pop" /></div>
              <div style={{ marginTop: 18 }}>
                <Scrap seed="pop-letter" tone="notebook" rotate={-1} jag={1.6} className="notebook" style={{ padding: "22px 18px" }}>
                  {g.wishlist ? <LetterBody text={g.wishlist} from={g.name} /> : <p className="letter">Su carta todavía no llega.</p>}
                </Scrap>
              </div>
              <p className="note center" style={{ marginTop: 16 }}>Shh, que sea secreto.</p>
            </Scrap>
          </div>
        </div>
      ) : null}
    </>
  );
}
