"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { rpc, lines } from "../../../lib/api";
import { Scrap, LetterBody, Cutout, Garland, CutName, Stocking, SockDefs, DateStamp, Typewriter, Starburst } from "../../../lib/ui";
import InvitePoster from "../../../lib/poster";
import { PEOPLE } from "../../../lib/people";

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
const VIEWS = ["botas", "carta"];

export default function Participant() {
  const { token } = useParams();
  const [me, setMe] = useState(null);
  const [error, setError] = useState("");
  const [view, setView] = useState("invitacion");
  const [draft, setDraft] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [justSent, setJustSent] = useState(false);
  const [popup, setPopup] = useState(false);

  async function load() {
    try { setMe(await rpc("me", { p_token: token })); setError(""); }
    catch (e) { setError(e.code === "not_found" ? "Este link no es válido. Pídele a Fer tu link personal." : "No pudimos cargar tu página. Intenta otra vez en un momento."); }
  }
  useEffect(() => {
    load();
    const d = store.get("wish-" + token); if (d) setDraft(d);
    const read = () => { const h = location.hash.slice(1); setView(VIEWS.includes(h) ? h : "invitacion"); window.scrollTo(0, 0); };
    read(); window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [token]);
  useEffect(() => { document.body.style.overflow = popup ? "hidden" : ""; }, [popup]);

  const go = (v) => { location.hash = v === "invitacion" ? "" : v; if (v === "invitacion") { setView(v); window.scrollTo(0, 0); } };
  function edit(v) { setDraft(v); setConfirming(false); store.set("wish-" + token, v); }

  async function submit() {
    setBusy(true); setMsg("");
    try {
      await rpc("submit_wishlist", { p_token: token, p_wishlist: draft });
      store.del("wish-" + token); setJustSent(true); await load();
    } catch (e) {
      setMsg(e.code === "already_submitted" ? "Tu carta ya estaba enviada." : e.code === "empty" ? "Escribe al menos un deseo." : "No se pudo mandar. Intenta otra vez.");
      await load();
    }
    setBusy(false); setConfirming(false);
  }

  if (error || !me) {
    return (
      <main className="wrap" style={{ paddingTop: 40 }}>
        <Scrap seed="load" tone="cream" rotate={-1}><p className={error ? "err center" : "note center"}>{error || "Cargando…"}</p></Scrap>
      </main>
    );
  }

  const submitted = !!me.wishlist_at;
  const progress = me.progress || [];
  const done = progress.filter((p) => p.done).length;
  const g = me.giftee;
  const count = lines(draft).length;
  const people = progress.length ? progress.map((p) => ({ slug: p.slug, name: p.name })) : PEOPLE;

  return (
    <>
      <SockDefs />
      {view === "invitacion" ? (
        <main className="wrap" style={{ paddingTop: 22, gap: 18 }}>
          <InvitePoster people={people} date={(me.event_date || "24 de diciembre").split("·")[0].trim()} deadline="12 de diciembre" />
          <div className="center">
            <p className="note" style={{ marginBottom: 12 }}>Hola, {me.name}. Esta es tu invitación.</p>
            <div className="row" style={{ justifyContent: "center" }}>
              <button onClick={() => go("botas")}>Entrar</button>
              {me.drawn && g ? <button className="green" onClick={() => setPopup(true)}>Ver a quién me tocó</button> : null}
            </div>
          </div>
        </main>
      ) : null}

      {view === "botas" ? (
        <>
          <Garland />
          <main className="wrap">
            <div className="row" style={{ justifyContent: "space-between" }}>
              <button className="paper sm" onClick={() => go("invitacion")}>← Invitación</button>
              <span className="note">Hola, {me.name}</span>
            </div>
            <Scrap seed="progress" tone="pink" rotate={-0.6} tapes={[{ c: "red", s: { top: -12, left: 24, transform: "rotate(-4deg)" } }]}>
              <p className="h">Las botas de la familia</p>
              <p>Van {done} de {progress.length} cartas. Cada bota con regalito ya mandó su carta.</p>
              <div className="mantel">
                <div className="socks">{progress.map((p, i) => <Stocking key={i} i={i} name={p.name.replace(/^Abuel(it)?[oa] /, "")} filled={p.done} />)}</div>
              </div>
            </Scrap>
            <div className="center">
              {submitted ? (
                <>
                  <p className="note">Tu carta ya está colgada en tu bota.</p>
                  <button className="paper" onClick={() => go("carta")}>Ver mi carta</button>
                </>
              ) : (
                <>
                  <button onClick={() => go("carta")}>Escribe tu carta</button>
                  <p className="note" style={{ marginTop: 10 }}>Tienes hasta el 12 de diciembre.</p>
                </>
              )}
              {me.drawn ? <p className="note" style={{ marginTop: 14 }}>¡Ya se hizo el sorteo! Revisa tu correo.</p> : null}
            </div>
          </main>
        </>
      ) : null}

      {view === "carta" ? (
        <>
          <Garland />
          <main className="wrap">
            <div className="row" style={{ justifyContent: "space-between" }}>
              <button className="paper sm" onClick={() => go("botas")}>← Las botas</button>
            </div>
            {!submitted ? (
              <>
                <Scrap seed="rules" tone="kraft" rotate={1} tapes={[{ c: "blue", s: { top: -10, right: 20, transform: "rotate(5deg)" } }]}>
                  <p className="h" style={{ color: "var(--ink)" }}>Tu carta para Santa</p>
                  <p>Escribe un deseo por renglón (puedes pegar links). Solo la puedes mandar <b>una vez</b>: después ya no se puede cambiar, así quien te regale compra con calma.</p>
                </Scrap>
                <Scrap seed="letter" tone="notebook" rotate={-0.6} jag={1.6} className="notebook" tapes={[{ c: "beige", s: { top: -12, left: -18, transform: "rotate(-30deg)" } }, { c: "beige", s: { top: -12, right: -18, transform: "rotate(28deg)" } }]}>
                  <div className="letter">
                    <div className="salute">Querido Santa Secreto:</div>
                    <div>Este año me encantaría…</div>
                    <Typewriter value={draft} onChange={edit} placeholder={"un libro de recetas\nunos calcetines calientitos\nhttps://..."} />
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
                  {confirming ? <p className="note" style={{ marginTop: 10 }}>¿Segur@? Después ya no la podrás cambiar.</p> : null}
                  {msg ? <p className="err">{msg}</p> : null}
                </div>
              </>
            ) : (
              <>
                <Scrap seed="sent" tone="notebook" rotate={0.8} jag={1.6} className="notebook" tapes={[{ c: "red", s: { top: -12, left: "40%", transform: "rotate(-3deg)" } }]}>
                  <div style={{ position: "absolute", right: 0, top: -40, zIndex: 4 }}><span className={`stamp ${justSent ? "pop" : ""}`}>ENVIADA</span></div>
                  <LetterBody text={me.wishlist} from={me.name} />
                </Scrap>
                <div className="center">
                  <p className="note">{justSent ? "¡Listo! Tu bota ya tiene regalito." : "Tu carta ya no se puede cambiar."}</p>
                  <button className="paper" onClick={() => go("botas")}>Ver las botas</button>
                </div>
              </>
            )}
          </main>
        </>
      ) : null}

      {popup && g ? (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={`Te tocó ${g.name}`} onClick={(e) => e.target === e.currentTarget && setPopup(false)}>
          <div className="pop">
            <button className="paper close" onClick={() => setPopup(false)}>Cerrar</button>
            <Scrap seed="pop" tone="cream" jag={2.6} tapes={[{ c: "orange", s: { top: -12, left: "30%", transform: "rotate(-5deg)" } }]} style={{ paddingTop: 40 }}>
              <p className="h center" style={{ color: "var(--ink)" }}>Te tocó regalarle a…</p>
              <div className="burst" style={{ margin: "14px 0 18px" }}><Starburst /><div className="photo-frame"><Cutout slug={g.slug} name={g.name} /><DateStamp /></div></div>
              <div className="center"><CutName text={g.name} size={44} seed="pop" /></div>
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
