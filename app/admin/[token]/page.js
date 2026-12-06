"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { rpc } from "../../../lib/api";

const ERR = {
  not_allowed: "This admin link isn't valid.",
  already_drawn: "Names are already drawn. Undo the draw first to change the group.",
  need_three: "Add at least 3 people before drawing.",
  no_valid_draw: "No valid draw with these \"don't pair with\" rules. Loosen one and try again.",
  name_required: "A name is required.",
};

function Person({ p, people, drawn, admin, origin, onChange, setMsg }) {
  const [name, setName] = useState(p.name);
  const [email, setEmail] = useState(p.email);
  const [sure, setSure] = useState("");
  const link = `${origin}/p/${p.token}`;
  const invite = `¡Hola ${p.name}! Este es tu link personal para nuestro Secret Santa. Ahí escribes tu lista de deseos y, después del sorteo, ves a quién le regalas: ${link}`;

  async function call(fn, args) {
    try { await rpc(fn, { p_admin: admin, ...args }); await onChange(); }
    catch (e) { setMsg(ERR[e.code] || e.message); }
  }
  const save = (avoid = p.avoid_id) =>
    call("admin_update", { p_id: p.id, p_name: name, p_email: email, p_avoid: avoid || null });

  async function copy() {
    try { await navigator.clipboard.writeText(link); setMsg(`Copied ${p.name}'s link.`); }
    catch { setMsg(`${p.name}'s link: ${link}`); }
  }
  function twice(key, fn) {
    if (sure === key) { setSure(""); fn(); } else { setSure(key); setTimeout(() => setSure(""), 4000); }
  }

  return (
    <div className="person">
      <div className="grid2">
        <div><label>Name</label><input value={name} onChange={(e) => setName(e.target.value)} onBlur={() => name !== p.name && save()} /></div>
        <div><label>Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => email !== p.email && save()} /></div>
        <div>
          <label>Don't pair with</label>
          <select value={p.avoid_id || ""} disabled={drawn} onChange={(e) => save(e.target.value)}>
            <option value="">Anyone is fine</option>
            {people.filter((o) => o.id !== p.id).map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
          </select>
        </div>
      </div>
      <div className="row">
        <span className={`pill ${p.has_wishlist ? "done" : ""}`}>{p.has_wishlist ? "Wishlist sent" : "No wishlist yet"}</span>
        <button className="ghost" onClick={copy}>Copy link</button>
        <a className="btn ghost" href={`https://wa.me/?text=${encodeURIComponent(invite)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        {p.email ? <a className="btn ghost" href={`mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent("Tu link de Secret Santa")}&body=${encodeURIComponent(invite)}`}>Email</a> : null}
        {p.has_wishlist ? <button className="ghost" onClick={() => twice("unlock", () => call("admin_unlock_wishlist", { p_id: p.id }))}>{sure === "unlock" ? "Erase their list?" : "Let them redo list"}</button> : null}
        {!drawn ? <button className="ghost" onClick={() => twice("rm", () => call("admin_remove", { p_id: p.id }))}>{sure === "rm" ? "Sure?" : "Remove"}</button> : null}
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
    try {
      const d = await rpc("admin_get", { p_admin: token });
      setData(d);
      setError("");
      return d;
    } catch (e) { setError(ERR[e.code] || "Couldn't load. Try again in a moment."); }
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
  function twice(key, fn) {
    if (sure === key) { setSure(""); fn(); } else { setSure(key); setTimeout(() => setSure(""), 4000); }
  }

  async function add(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    if (await call("admin_add", { p_name: newName, p_email: newEmail })) { setNewName(""); setNewEmail(""); }
  }

  if (error) return (<><header className="top"><div className="wrap"><h1>Organizer</h1></div></header><main className="wrap"><div className="card"><p className="err">{error}</p></div></main></>);
  if (!data) return (<><header className="top"><div className="wrap"><h1>Organizer</h1></div></header><main className="wrap"><p className="note">Loading…</p></main></>);

  const people = data.participants;
  const drawn = !!data.settings.drawn_at;
  const withList = people.filter((p) => p.has_wishlist).length;

  return (
    <>
      <header className="top">
        <div className="wrap">
          <h1>{data.settings.event_name} · Organizer</h1>
          <p>{people.length} people · {withList} wishlists in · {drawn ? "names drawn" : "not drawn yet"}</p>
        </div>
      </header>
      <main className="wrap">
        {msg ? <div className="warn" role="status">{msg}</div> : null}

        <section className="card tag">
          <h2>Draw names</h2>
          {drawn ? (
            <>
              <p className="ok">Names drawn on {new Date(data.settings.drawn_at).toLocaleDateString()}.</p>
              <p className="note">Everyone sees their person on their own link. Matches are never shown here, so you can play too.</p>
              <button className="ghost" onClick={() => twice("reset", () => call("admin_reset_draw", {}, "Draw undone. You can edit the group and draw again."))}>
                {sure === "reset" ? "Undo the draw? Everyone loses their match" : "Undo draw"}
              </button>
            </>
          ) : (
            <>
              <p className="note">Nobody draws themselves or anyone under "Don't pair with". You can draw before every wishlist is in; lists show up for the giver as soon as they're sent.</p>
              <button disabled={people.length < 3} onClick={() => twice("draw", () => call("admin_draw", {}, "Names drawn. Everyone can now open their link to see who they got."))}>
                {sure === "draw" ? `Draw names for ${people.length} people?` : "Draw names"}
              </button>
            </>
          )}
        </section>

        <section className="card tag">
          <h2>People</h2>
          <p className="note">Send each person their own link. It's their login: whoever has it can see that person's match, so send it only to them.</p>
          {!drawn ? (
            <form className="row" onSubmit={add} style={{ margin: "12px 0 4px" }}>
              <input aria-label="Name" placeholder="Name" value={newName} onChange={(e) => setNewName(e.target.value)} style={{ flex: "1 1 160px" }} />
              <input aria-label="Email" type="email" placeholder="Email (optional)" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} style={{ flex: "2 1 200px" }} />
              <button type="submit" disabled={!newName.trim()}>Add person</button>
            </form>
          ) : null}
          {people.length ? people.map((p) => (
            <Person key={p.id + p.name + p.email + p.avoid_id + p.has_wishlist} p={p} people={people} drawn={drawn} admin={token} origin={origin} onChange={load} setMsg={setMsg} />
          )) : <p className="note">No one yet.</p>}
        </section>

        <section className="card tag">
          <h2>Event details</h2>
          <div className="grid2">
            <div><label>Name</label><input value={settings.event_name} onChange={(e) => setSettings({ ...settings, event_name: e.target.value })} /></div>
            <div><label>Exchange date</label><input value={settings.event_date} placeholder="24 de diciembre" onChange={(e) => setSettings({ ...settings, event_date: e.target.value })} /></div>
          </div>
          <div style={{ marginTop: 14 }}><label>Note for everyone</label><input value={settings.note} placeholder="Abrimos los regalos después de la cena" onChange={(e) => setSettings({ ...settings, note: e.target.value })} /></div>
          <div className="row" style={{ marginTop: 14 }}>
            <button onClick={() => call("admin_save_settings", { p_name: settings.event_name, p_date: settings.event_date, p_note: settings.note }, "Event details saved.")}>Save details</button>
          </div>
        </section>

        <p className="note">Keep this organizer link private. Anyone with it can manage the group.</p>
      </main>
    </>
  );
}
