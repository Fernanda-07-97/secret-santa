"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Scrap, Garland, Banner } from "../lib/ui";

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
    <Garland />
    <main className="wrap">
      <Banner />
      <Scrap seed="home" tone="white" rotate={-1.2} tapes={[{ c: "orange", s: { top: -12, left: "40%", transform: "rotate(-4deg)" } }]}>
        <form onSubmit={go}>
          <p className="big">Abre tu link personal</p>
          <p className="type">Te lo mandamos por correo o WhatsApp. Si solo tienes el código, pégalo aquí.</p>
          <div className="row" style={{ marginTop: 14 }}>
            <input aria-label="Tu código" value={code} onChange={(e) => setCode(e.target.value)} placeholder="tu código o link" style={{ flex: "1 1 220px" }} />
            <button type="submit">Entrar</button>
          </div>
        </form>
      </Scrap>
    </main>
    </>
  );
}
