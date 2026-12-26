import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("admin entry points use the wide workspace shell", async () => {
  const [admin, activity] = await Promise.all([
    read("../app/admin/page.tsx"),
    read("../app/admin/activity/page.tsx"),
  ]);
  for (const source of [admin, activity]) {
    assert.match(source, /auth-shell admin-shell admin-workspace/);
    assert.match(source, /admin-wide-card admin-workspace-card/);
  }
});

test("profile content is grouped into balanced editor and history columns", async () => {
  const profile = await read("../app/profile/page.tsx");
  assert.match(profile, /auth-shell profile-workspace/);
  assert.match(profile, /profile-edit-card profile-wide-card/);
  assert.match(profile, /profile-content-grid/);
  assert.match(profile, /<section className="player-history">/);
});

test("wide responsive layouts and lightweight 3D styling have mobile and motion fallbacks", async () => {
  const css = await read("../app/globals.css");
  for (const selector of [
    ".room-browser-content{width:min(1480px",
    ".admin-workspace-card{width:min(100%,1600px)",
    ".profile-wide-card{width:min(100%,1440px)",
    ".profile-wide-card .avatar-preview-3d{height:390px}",
    "@media(max-width:900px)",
    "@media(max-width:620px)",
    "@media(prefers-reduced-motion:reduce)",
  ]) assert.ok(css.includes(selector), "Missing responsive UI rule: " + selector);
  assert.ok(css.includes(".profile-wide-card .player-history{"), "Profile history should use the right-side panel styling.");
});


test("room tools are grouped into one compact toolbar with concise player, chat, and points controls", async () => {
  const room = await read("../app/lounge/room.tsx");
  const css = await read("../app/globals.css");
  assert.match(room, /className="lounge-room-tools" aria-label="Panel room"/);
  assert.ok(room.includes('aria-label="Lihat pemain room">👥 {room.players.length}'));
  assert.ok(room.includes('aria-label="Buka chat room">💬 {chatMessages.length}'));
  assert.match(room, /aria-label="Buka klasemen Universe">🏆 POIN/);
  assert.ok(css.includes(".lounge-room-tools{position:absolute"));
  assert.ok(css.includes(".lounge-room-tools>details{position:relative"));
});
