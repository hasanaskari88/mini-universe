import { redirect } from "next/navigation";

export default function HomePage() {
  // The product opens directly into the playable universe, not a school-style landing page.
  redirect("/lounge");
}
