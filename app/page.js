"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header, Gift } from "../lib/ui";

export default function Home() {
  const [code, setCode] = useState("");
  const router = useRouter();

  function go(e) {
    e.preventDefault();
    const c = code.trim().split("/").filter(Boolean).pop();
    if (c) router.push(`/p/${encodeURIComponent(c)}`);
  }

  return (
    <>
      <Header title="¡Intercambio navideño!">
        <p>Escribe tu carta con lo que te gustaría recibir y descubre a quién le vas a regalar.</p>
      </Header>
      <main className="wrap">
        <form className="card center" onSubmit={go}>
          <span className="kicker">Entrar</span>
          <h2>Abre tu link personal</h2>
          <p className="note">Te lo mandamos por WhatsApp o correo. Si solo tienes el código, pégalo aquí.</p>
          <div className="row" style={{ marginTop: 14, justifyContent: "center" }}>
            <input aria-label="Tu código" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Tu código o link" style={{ flex: "1 1 220px", maxWidth: 420 }} />
            <button type="submit">Entrar</button>
          </div>
        </form>
        <Gift opened={false} hint="" colors={["#1b8a5a", "#ff6fae"]} onOpen={() => document.querySelector("input")?.focus()} />
      </main>
    </>
  );
}
