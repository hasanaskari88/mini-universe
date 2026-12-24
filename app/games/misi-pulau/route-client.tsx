"use client";

import { useSearchParams } from "next/navigation";
import MisiPulauClient from "./client";
import MisiPulauSoloClient from "./solo-client";

export default function MisiPulauRouteClient() {
  const search = useSearchParams();
  return search.get("solo") === "1" ? <MisiPulauSoloClient /> : <MisiPulauClient />;
}
