"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { rpc } from "../../../lib/api";
import { Ransom, Scrap, Garland } from "../../../lib/ui";

const ERR = {
  not_allowed: "Este link de organizador no es válido.",
  already_drawn: "Ya se hizo el sorteo. Deshazlo primero para cambiar el grupo.",
  need_three: "Agrega al menos 3 personas antes del sorteo.",
  no_valid_draw: "No hay un sorteo posible con estas reglas de \"no emparejar\". Quita alguna e intenta de nuevo.",
  name_required: "Falta el nombre.",
};
const AV = ["#d7263d", "#1b8a5a", "#ff8a2a", "#3fb6ff", "#ff6fae", "#8f6bff", "#e0a400"];

function Person({ p, i, people, drawn, admin, origin, onChange, setMsg }) {
  const [name, setName] = useState(p.name);
  const [email, setEmail] = useState(p.email);
  const [sure, setSure] = useState("");
  const link = `${origin}/p/${p.token}`;
  const invite = `¡Hola ${p.name}! 🎄 Este es tu link personal para nuestro intercambio navideño. Ahí escribes tu carta de deseos y, después del sorteo, abres tu regalo para ver a quién le regalas: ${link}`;

  async function call(fn, args) {
    try { await rpc(fn, { p_admin: admin, ...args }); await onChange(); }
    catch (e) { setMsg(ERR[e.code] || e.message); }
  }
  const save = (avoid = p.avoid_id) => call("admin_update", { p_id: p.id, p_name: name, p_email: email, p_avoid: avoid || null });
  async function copy() {
    try { await navigator.clipboard.writeText(link); setMsg(`Link de ${p.name} copiado.`); }
    catch { setMsg(`Link de ${p.name}: ${link}`); }
  }
  function twice(key, fn) { if (sure === key) { setSure(""); fn(); } else { setSure(key); setTimeout(() => setSure(""), 4000); } }

  return (
    <div className="person">
      <div className="row" style={{ justifyContent: "space-between" }}>
                <div><h3 className="marker" style={{ fontSize: 22, margin: 0 }}>{p.name}</h3>{p.family ? <span className="note">familia {p.family}</span> : null}</div>
        <span className={`pill ${p.has_wishlist ? "done" : ""}`}>{p.has_wishlist ? "Carta enviada" : "Sin carta aún"}</span>
      </div>
      <div className="grid2">
        <div><label>Nombre</label><input value={name} onChange={(e) => setName(e.target.value)} onBlur={() => name !== p.name && save()} /></div>
        <div><label>Correo</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => email !== p.email && save()} /></div>
        <div>
          <label>No emparejar con</label>
          <select value={p.avoid_id || ""} disabled={drawn} onChange={(e) => save(e.target.value)}>
            <option value="">Con quien sea</option>
            {people.filter((o) => o.id !== p.id).map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
          </select>
        </div>
      </div>
      <div className="row">
        <a className="btn sm" href={`https://wa.me/?text=${encodeURIComponent(invite)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        {p.email ? <a className="btn paper sm" href={`mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent("Tu link del intercambio navideño")}&body=${encodeURIComponent(invite)}`}>Correo</a> : null}
        <button className="paper sm" onClick={copy}>Copiar link</button>
        {p.has_wishlist ? <button className="paper sm" onClick={() => twice("unlock", () => call("admin_unlock_wishlist", { p_id: p.id }))}>{sure === "unlock" ? "¿Borrar su carta?" : "Dejar que la reescriba"}</button> : null}
        {!drawn ? <button className="paper sm" onClick={() => twice("rm", () => call("admin_remove", { p_id: p.id }))}>{sure === "rm" ? "¿Segura?" : "Quitar"}</button> : null}
      </div>
    </div>
  );
}

export default function Admin() {
  const { token } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [settings, setSettings] = useState({ event_name: "", event_date: "", note: "" });
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [sure, setSure] = useState("");
  const [origin, setOrigin] = useState("");

  async function load() {
    try { const d = await rpc("admin_get", { p_admin: token }); setData(d); setError(""); return d; }
    catch (e) { setError(ERR[e.code] || "No se pudo cargar. Intenta de nuevo en un momento."); }
  }
  useEffect(() => {
    setOrigin(window.location.origin);
    load().then((d) => d && setSettings({ event_name: d.settings.event_name, event_date: d.settings.event_date, note: d.settings.note }));
  }, [token]);

  async function call(fn, args = {}, ok = "") {
    setMsg("");
    try { await rpc(fn, { p_admin: token, ...args }); await load(); if (ok) setMsg(ok); return true; }
    catch (e) { setMsg(ERR[e.code] || e.message); return false; }
  }
  function twice(key, fn) { if (sure === key) { setSure(""); fn(); } else { setSure(key); setTimeout(() => setSure(""), 4000); } }

  async function add(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    if (await call("admin_add", { p_name: newName, p_email: newEmail })) { setNewName(""); setNewEmail(""); }
  }

  if (error) return (<main className="wrap"><Ransom text="ORGANIZADORA" /><Scrap seed="e"><p className="err center">{error}</p></Scrap></main>);
  if (!data) return (<main className="wrap"><Ransom text="ORGANIZADORA" /><p className="note center">Cargando…</p></main>);

  const people = data.participants;
  const drawn = !!data.settings.drawn_at;
  const withList = people.filter((p) => p.has_wishlist).length;

  return (
    <>
      <Garland />
      <main className="wrap">
        <Ransom text="ORGANIZADORA" />
        <p className="marker center" style={{ fontSize: 22, margin: 0 }}>{people.length} personas · {withList} cartas · {drawn ? "sorteo hecho" : "sin sorteo"}</p>
        {msg ? <div className="warn" role="status">{msg}</div> : null}

        <Scrap seed="a-draw" tone="pink" rotate={-0.6} tapes={[{ c: "blue", s: { top: -12, left: 24, transform: "rotate(-4deg)" } }]}>
                    <h2 className="h">{drawn ? "¡Nombres sorteados!" : "Sortear nombres"}</h2>
          {drawn ? (
            <>
              <p className="ok">Sorteo hecho el {new Date(data.settings.drawn_at).toLocaleDateString("es-MX", { day: "numeric", month: "long" })}.</p>
              <p className="note">Cada quien ve su invitación y su persona en su propio link. Aquí nunca se muestran las parejas, así que tú también puedes jugar.</p>
              <button className="paper sm" onClick={() => twice("reset", () => call("admin_reset_draw", {}, "Sorteo deshecho. Puedes editar el grupo y sortear otra vez."))}>
                {sure === "reset" ? "¿Deshacer? Todos pierden su persona" : "Deshacer sorteo"}
              </button>
            </>
          ) : (
            <>
              <p className="note">El sorteo se hace solo cuando llega la última carta. Nadie se saca a sí mismo, a su familia ni a su pareja. Usa este botón solo si quieres sortear antes de que lleguen todas.</p>
              <button disabled={people.length < 3} onClick={() => twice("draw", async () => { if (await call("admin_draw", {}, "¡Listo! Ya todos pueden ver su invitación en su link.")); })}>
                {sure === "draw" ? `¿Sortear entre ${people.length} personas?` : "Sortear nombres"}
              </button>
            </>
          )}
        </Scrap>

        <Scrap seed="a-people" tone="white" rotate={0.4} tapes={[{ c: "orange", s: { top: -12, right: 30, transform: "rotate(4deg)" } }]}>
                    <h2 className="h">Quién juega</h2>
          <p className="note">Manda a cada quien su propio link: es su entrada. Quien tenga el link ve a quién le tocó esa persona, así que mándalo solo a ella.</p>
          {!drawn ? (
            <form className="row" onSubmit={add} style={{ margin: "14px 0 4px" }}>
              <input aria-label="Nombre" placeholder="Nombre" value={newName} onChange={(e) => setNewName(e.target.value)} style={{ flex: "1 1 160px" }} />
              <input aria-label="Correo" type="email" placeholder="Correo (opcional)" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} style={{ flex: "2 1 200px" }} />
              <button type="submit" disabled={!newName.trim()}>Agregar</button>
            </form>
          ) : null}
          <div className="people">
            {people.length ? people.map((p, i) => (
              <Person key={p.id + p.name + p.email + p.avoid_id + p.has_wishlist} p={p} i={i} people={people} drawn={drawn} admin={token} origin={origin} onChange={load} setMsg={setMsg} />
            )) : <p className="note">Todavía no hay nadie.</p>}
          </div>
        </Scrap>

        <Scrap seed="a-details" tone="kraft" rotate={-0.4}>
                    <h2 className="h">El intercambio</h2>
          <div className="grid2" style={{ marginTop: 10 }}>
            <div><label>Nombre</label><input value={settings.event_name} onChange={(e) => setSettings({ ...settings, event_name: e.target.value })} /></div>
            <div><label>Fecha del intercambio</label><input value={settings.event_date} placeholder="24 de diciembre" onChange={(e) => setSettings({ ...settings, event_date: e.target.value })} /></div>
          </div>
          <div style={{ marginTop: 14 }}><label>Nota para todos</label><input value={settings.note} placeholder="Abrimos los regalos después de la cena" onChange={(e) => setSettings({ ...settings, note: e.target.value })} /></div>
          <div className="row" style={{ marginTop: 16 }}>
            <button onClick={() => call("admin_save_settings", { p_name: settings.event_name, p_date: settings.event_date, p_note: settings.note }, "Detalles guardados.")}>Guardar detalles</button>
          </div>
        </Scrap>

        <p className="note center">Guarda este link de organizadora en privado: con él se puede administrar todo el grupo.</p>
      </main>
    </>
  );
}
