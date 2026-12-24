import { Suspense } from "react";
import MisiPulauClient from "./client";

export default function MisiPulauPage() {
  return (
    <Suspense fallback={<main className="misi-pulau-page"><div className="misi-pulau-panel">Menyiapkan Misi Pulau…</div></main>}>
      <MisiPulauClient />
    </Suspense>
  );
}
