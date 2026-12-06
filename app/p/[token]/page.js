"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { rpc, lines } from "../../../lib/api";
import { Header, Gift, Envelope, Letter, confetti } from "../../../lib/ui";

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};

function Shell({ children }) {
  return (<><Header title="¡Intercambio navideño!" /><main className="wrap">{children}</main></>);
}

export default function Participant() {
  const { token } = useParams();
  const [me, setMe] = useState(null);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [opened, setOpened] = useState(false);
  const [theirEnv, setTheirEnv] = useState(false);
  const [myEnv, setMyEnv] = useState(false);
  const [stamp, setStamp] = useState(false);

  async function load() {
    try { setMe(await rpc("me", { p_token: token })); setError(""); }
    catch (e) { setError(e.code === "not_found" ? "Este link no es válido. Pídele a quien organiza tu link personal." : "No pudimos cargar tu página. Intenta de nuevo en un momento."); }
  }

  useEffect(() => {
    load();
    const d = store.get("wish-" + token); if (d) setDraft(d);
    if (store.get("opened-" + token)) setOpened(true);
  }, [token]);

  function edit(v) { setDraft(v); setConfirming(false); store.set("wish-" + token, v); }

  function openGift() {
    if (opened) return;
    setOpened(true);
    store.set("opened-" + token, "1");
    setTimeout(() => confetti(), 400);
  }

  async function submit() {
    setBusy(true); setMsg("");
    try {
      await rpc("submit_wishlist", { p_token: token, p_wishlist: draft });
      store.del("wish-" + token);
      setMyEnv(true); setStamp(false);
      await load();
      setTimeout(() => { setMyEnv(false); setStamp(true); }, 700);
      setTimeout(() => confetti(50), 1100);
    } catch (e) {
      setMsg(e.code === "already_submitted" ? "Tu carta ya estaba enviada." : e.code === "empty" ? "Escribe al menos un deseo." : "No se pudo enviar. Intenta otra vez.");
      await load();
    }
    setBusy(false); setConfirming(false);
  }

  if (error) return <Shell><div className="card center"><p className="err">{error}</p></div></Shell>;
  if (!me) return <Shell><p className="note center">Cargando…</p></Shell>;

  const submitted = !!me.wishlist_at;
  const count = lines(draft).length;
  const g = me.giftee;

  const giftCard = (
    <section className="card pink center" key="gift">
      <span className="kicker">El sorteo</span>
      <h2>{me.drawn && g ? (opened ? "¡Te tocó!" : "Tienes un regalo esperando") : "Tu persona secreta"}</h2>
      {me.drawn && g ? (
        <>
          <Gift opened={opened} onOpen={openGift} name={g.name} />
          {opened ? (
            <div style={{ marginTop: 10 }}>
              <p className="note">Shh, que sea secreto.</p>
              {g.wishlist ? (
                <>
                  <Envelope open={theirEnv} onClick={() => setTheirEnv(!theirEnv)} peek={g.wishlist} initial={g.name[0]} label={theirEnv ? "Toca para cerrar" : `La carta de ${g.name}: toca para abrirla`} />
                  {theirEnv ? <div style={{ textAlign: "left", marginTop: 16 }}><Letter to="Querido Santa Secreto:" from={g.name} text={g.wishlist} /></div> : null}
                </>
              ) : (
                <div className="warn" style={{ marginTop: 14 }}>La carta de {g.name} todavía no llega. Vuelve a revisar en unos días.</div>
              )}
            </div>
          ) : null}
        </>
      ) : (
        <>
          <Gift opened={false} onOpen={() => {}} colors={["#3fb6ff", "#ffc23d"]} hint="" />
          <p className="note" style={{ marginTop: 16 }}>Todavía no se hace el sorteo. Cuando esté listo, aquí vas a abrir tu regalo y descubrir a quién le regalas.</p>
        </>
      )}
    </section>
  );

  const letterCard = (
    <section className="card green" key="letter">
      <span className="kicker">Tu carta</span>
      <h2>{submitted ? "Tu carta ya va en camino" : "Escribe tu carta de deseos"}</h2>
      {submitted ? (
        <>
          <Envelope open={myEnv} stamp={stamp} onClick={() => setMyEnv(!myEnv)} peek={me.wishlist} initial={me.name[0]} label={myEnv ? "Toca para cerrar" : "Sellada y enviada. Toca para leerla."} />
          {myEnv ? <div style={{ marginTop: 16 }}><Letter to="Querido Santa Secreto:" from={me.name} text={me.wishlist} /></div> : null}
          <p className="note center">Ya no se puede cambiar, así quien te regale puede comprar con calma.</p>
        </>
      ) : (
        <>
          <p className="note">Un deseo por renglón. Puedes pegar links de tiendas.</p>
          <div className="warn" style={{ margin: "10px 0 16px" }}>Solo la puedes enviar <b>una vez</b>. Después ya no se puede editar, así que revísala bien.</div>
          <div className="letter">
            <div className="salute">Querido Santa Secreto:</div>
            <div>Este año me encantaría…</div>
            <textarea aria-label="Mis deseos" value={draft} onChange={(e) => edit(e.target.value)} maxLength={5000}
              placeholder={"Un libro de cocina\nCalcetines navideños\nhttps://..."} />
            <div className="sign">Con cariño, {me.name}</div>
          </div>
          <div className="row" style={{ marginTop: 18, justifyContent: "center" }}>
            {!confirming ? (
              <button className="red" disabled={!count || busy} onClick={() => setConfirming(true)}>Sellar y enviar mi carta</button>
            ) : (
              <>
                <button className="red" disabled={busy} onClick={submit}>{busy ? "Enviando…" : `Sí, enviar ${count} ${count === 1 ? "deseo" : "deseos"}`}</button>
                <button className="ghost" disabled={busy} onClick={() => setConfirming(false)}>Seguir escribiendo</button>
              </>
            )}
          </div>
          {confirming ? <p className="note center">¿Lista/o? Después ya no la podrás cambiar.</p> : null}
          {msg ? <p className="err center">{msg}</p> : null}
        </>
      )}
    </section>
  );

  return (
    <>
      <Header title={`¡Hola, ${me.name}!`}>
        <p>{me.event_name}{me.event_date ? ` · ${me.event_date}` : ""}</p>
        {me.note ? <p>{me.note}</p> : null}
      </Header>
      <main className="wrap">
        {me.drawn ? [giftCard, letterCard] : [letterCard, giftCard]}
      </main>
    </>
  );
}
