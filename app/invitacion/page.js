"use client";
import InvitePoster from "../../lib/poster";
import { PEOPLE } from "../../lib/people";

// The invite on its own (used for the email image too).
export default function Invitacion() {
  return (
    <main className="wrap" style={{ paddingTop: 24 }}>
      <InvitePoster people={PEOPLE} />
    </main>
  );
}
