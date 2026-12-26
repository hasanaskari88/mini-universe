import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("HTML result bridge requests a fresh session before every replay and swaps the session id", async () => {
  const source = await read("../public/games/universe-result-bridge.js");
  const listeners = new Map();
  const parentMessages = [];
  const parent = { postMessage: (data, origin) => parentMessages.push({ data, origin }) };
  let id = 0;
  const window = {
    parent,
    location: { origin: "https://grisan.test" },
    crypto: { randomUUID: () => "request-" + (++id) },
    addEventListener: (name, callback) => listeners.set(name, callback),
    setTimeout,
    clearTimeout,
  };
  vm.runInNewContext(source, { window, Promise, Map, Number, Array, Math, Date });
  const receive = (data, origin = "https://grisan.test", sourceWindow = parent) =>
    listeners.get("message")({ data, origin, source: sourceWindow });

  receive({ type: "grisan-universe:game-session", slug: "dikejar-macan", sessionId: "session-1" });
  assert.equal(window.GrisanUniverseResult.submit({ slug: "dikejar-macan", answers: [1, 2], score: 100 }), true);
  assert.equal(parentMessages[0].data.type, "grisan-universe:game-complete");
  assert.equal(parentMessages[0].data.sessionId, "session-1");

  const nextRound = window.GrisanUniverseResult.requestNextRound();
  const request = parentMessages[1].data;
  assert.equal(request.type, "grisan-universe:game-next-round");
  assert.equal(request.sessionId, "session-1");
  receive({ type: "grisan-universe:game-session", slug: "dikejar-macan", sessionId: "session-2", requestId: request.requestId });
  assert.equal(await nextRound, true);
  assert.equal(window.GrisanUniverseResult.submit({ slug: "dikejar-macan", answers: [0], score: 50 }), true);
  assert.equal(parentMessages[2].data.sessionId, "session-2");
});

test("result bridge ignores replay session responses from another origin or window", async () => {
  const source = await read("../public/games/universe-result-bridge.js");
  const listeners = new Map();
  const parent = { postMessage() {} };
  const window = {
    parent, location: { origin: "https://grisan.test" },
    crypto: { randomUUID: () => "request-1" },
    addEventListener: (name, callback) => listeners.set(name, callback),
    setTimeout, clearTimeout,
  };
  vm.runInNewContext(source, { window, Promise, Map, Number, Array, Math, Date });
  const receive = (data, origin, sourceWindow) => listeners.get("message")({ data, origin, source: sourceWindow });
  receive({ type: "grisan-universe:game-session", slug: "charlie-sirkus-3d", sessionId: "session-1" }, "https://evil.test", parent);
  assert.equal(window.GrisanUniverseResult.submit({ slug: "charlie-sirkus-3d", answers: [] }), false);
  receive({ type: "grisan-universe:game-session", slug: "charlie-sirkus-3d", sessionId: "session-1" }, "https://grisan.test", {});
  assert.equal(window.GrisanUniverseResult.submit({ slug: "charlie-sirkus-3d", answers: [] }), false);
});

test("parent waits for the previous result before creating a fresh replay session", async () => {
  const page = await read("../app/games/play/[slug]/page.tsx");
  assert.match(page, /grisan-universe:game-next-round/);
  assert.match(page, /if \(previousSave\) await previousSave/);
  assert.match(page, /handledSessionsRef\.current\.has\(sessionId\)/);
  assert.match(page, /body: \{ action: "start", slug \}/);
  assert.match(page, /requestId: value\.requestId/);
  assert.match(page, /trackSave\(pending\)/);
});

test("both HTML games wait for a new server session before restarting a completed round", async () => {
  const macan = await read("../public/games/dikejar-macan.html");
  const circus = await read("../public/games/sirkus-3d.html");
  assert.match(macan, /async function startGame\(\) \{\s*sfx\.init\(\);\s*const nextRoundReady = await window\.GrisanUniverseResult\?\.requestNextRound\?\.\(\);\s*if \(nextRoundReady === false\) return;/);
  assert.match(circus, /async function restartGame\(\) \{\s*sound\.init\(\);\s*const nextRoundReady = await window\.GrisanUniverseResult\?\.requestNextRound\?\.\(\);\s*if \(nextRoundReady === false\) return;/);
});
