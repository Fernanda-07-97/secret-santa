"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [code, setCode] = useState("");
  const router = useRouter();

  function go(e) {
    e.preventDefault();
    const c = code.trim().split("/").pop();
    if (c) router.push(`/p/${encodeURIComponent(c)}`);
  }

  return (
    <>
      <header className="top">
        <div className="wrap">
          <h1>Secret Santa</h1>
          <p>Entra con tu link personal para escribir tu lista de deseos y ver a quién le vas a regalar.</p>
        </div>
      </header>
      <main className="wrap">
        <form className="card tag" onSubmit={go}>
          <h2>Entrar</h2>
          <p className="note">Abre el link que te mandaron. Si solo tienes el código, pégalo aquí.</p>
          <div className="row" style={{ marginTop: 12 }}>
            <input aria-label="Tu código" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Tu código o link" style={{ flex: 1, minWidth: 200 }} />
            <button type="submit">Entrar</button>
          </div>
        </form>
      </main>
    </>
  );
}
