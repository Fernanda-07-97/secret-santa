"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { rpc, lines } from "../../../lib/api";

function Item({ text }) {
  const parts = text.split(/(https:\/\/\S+)/g);
  return (
    <li>
      {parts.map((p, i) =>
        p.startsWith("https://") ? (
          <a key={i} href={p} target="_blank" rel="noopener noreferrer">{p}</a>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </li>
  );
}

function Wishlist({ text }) {
  return <ul className="list">{lines(text).map((l, i) => <Item key={i} text={l} />)}</ul>;
}

export default function Participant() {
  const { token } = useParams();
  const [me, setMe] = useState(null);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function load() {
    try {
      setMe(await rpc("me", { p_token: token }));
      setError("");
    } catch (e) {
      setError(e.code === "not_found" ? "Este link no es válido. Pídele a quien organiza tu link personal." : "No pudimos cargar tu página. Intenta de nuevo en un momento.");
    }
  }

  useEffect(() => {
    load();
    try { const d = localStorage.getItem("wish-" + token); if (d) setDraft(d); } catch {}
  }, [token]);

  function edit(v) {
    setDraft(v);
    setConfirming(false);
    try { localStorage.setItem("wish-" + token, v); } catch {}
  }

  async function submit() {
    setBusy(true);
    setMsg("");
    try {
      await rpc("submit_wishlist", { p_token: token, p_wishlist: draft });
      try { localStorage.removeItem("wish-" + token); } catch {}
      await load();
    } catch (e) {
      setMsg(e.code === "already_submitted" ? "Tu lista ya estaba enviada." : e.code === "empty" ? "Escribe al menos una idea." : "No se pudo enviar. Intenta otra vez.");
      await load();
    }
    setBusy(false);
    setConfirming(false);
  }

  if (error) {
    return (
      <>
        <header className="top"><div className="wrap"><h1>Secret Santa</h1></div></header>
        <main className="wrap"><div className="card"><p className="err">{error}</p></div></main>
      </>
    );
  }
  if (!me) {
    return (
      <>
        <header className="top"><div className="wrap"><h1>Secret Santa</h1></div></header>
        <main className="wrap"><p className="note">Cargando…</p></main>
      </>
    );
  }

  const submitted = !!me.wishlist_at;
  const count = lines(draft).length;

  return (
    <>
      <header className="top">
        <div className="wrap">
          <h1>¡Hola, {me.name}!</h1>
          <p>{me.event_name}{me.event_date ? ` · ${me.event_date}` : ""}</p>
          {me.note ? <p>{me.note}</p> : null}
        </div>
      </header>
      <main className="wrap">
        <section className="card tag">
          <h2>Tu persona</h2>
          {me.drawn && me.giftee ? (
            <>
              <p className="note" style={{ margin: 0 }}>Te tocó regalarle a</p>
              <div className="big">{me.giftee.name}</div>
              {me.giftee.wishlist ? (
                <>
                  <strong>Su lista de deseos</strong>
                  <Wishlist text={me.giftee.wishlist} />
                </>
              ) : (
                <p className="note">Todavía no ha enviado su lista. Vuelve a revisar en unos días.</p>
              )}
              <p className="note" style={{ marginTop: 16 }}>Shh, que sea secreto.</p>
            </>
          ) : (
            <p className="note">Todavía no se sortean los nombres. Cuando se haga el sorteo, aquí vas a ver a quién le regalas y su lista.</p>
          )}
        </section>

        <section className="card tag">
          <h2>Tu lista de deseos</h2>
          {submitted ? (
            <>
              <p className="ok" style={{ margin: 0 }}>Lista enviada</p>
              <Wishlist text={me.wishlist} />
              <p className="note">Ya no se puede cambiar, así quien te regale puede comprar con calma.</p>
            </>
          ) : (
            <>
              <p className="note">Escribe una idea por línea. Puedes pegar links de tiendas.</p>
              <div className="warn" style={{ margin: "10px 0 14px" }}>
                Solo puedes enviarla <strong>una vez</strong>. Después ya no se puede editar, así que revísala bien.
              </div>
              <label htmlFor="wish">Mis ideas</label>
              <textarea id="wish" value={draft} onChange={(e) => edit(e.target.value)} maxLength={5000}
                placeholder={"Un libro de cocina mexicana\nCalcetines divertidos\nhttps://..."} />
              <div className="row" style={{ marginTop: 12 }}>
                {!confirming ? (
                  <button disabled={!count || busy} onClick={() => setConfirming(true)}>Enviar mi lista</button>
                ) : (
                  <>
                    <button disabled={busy} onClick={submit}>{busy ? "Enviando…" : `Sí, enviar ${count} ${count === 1 ? "idea" : "ideas"}`}</button>
                    <button className="ghost" disabled={busy} onClick={() => setConfirming(false)}>Seguir editando</button>
                  </>
                )}
              </div>
              {confirming ? <p className="note">¿Segura/o? Después ya no la podrás cambiar.</p> : null}
              {msg ? <p className="err">{msg}</p> : null}
            </>
          )}
        </section>
      </main>
    </>
  );
}
