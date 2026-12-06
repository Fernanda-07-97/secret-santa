"use client";
import { useParams } from "next/navigation";
import { Cutout, CutName, DateStamp, Starburst } from "../../../lib/ui";
import { PEOPLE } from "../../../lib/people";

// The picture that goes in each person's draw email: their person's cut-out on a starburst, with the name in magazine letters.
export default function Tarjeta() {
  const { slug } = useParams();
  const p = PEOPLE.find((x) => x.slug === slug) || PEOPLE[0];
  return (
    <><style>{`body::before{display:none}`}</style><div id="card" style={{ width: 600, padding: "36px 20px 34px", background: "#2f6b33", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <p style={{ position: "relative", zIndex: 2, color: "#f3ead6", fontSize: 22, letterSpacing: 2, textTransform: "uppercase", margin: "0 0 6px" }}>Te tocó regalarle a…</p>
      <div className="burst" style={{ margin: "34px 0 26px" }}><Starburst /><div className="photo-frame"><Cutout slug={p.slug} name={p.name} /><DateStamp /></div></div>
      <CutName text={p.name} size={50} seed="mail" />
    </div></>
  );
}
