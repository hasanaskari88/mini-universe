import test from "node:test";
import assert from "node:assert/strict";
import { buildTkaPlayerProfile } from "../supabase/functions/admin-player-management/tka-player-provision.mjs";

const userId = "7f2c4f7a-0c13-4f84-9b3a-9d2e3c4b5a6f";

test("rejects missing or invalid auth users", () => {
  assert.equal(buildTkaPlayerProfile(null).reason, "invalid-user");
  assert.equal(buildTkaPlayerProfile({ id: "not-a-uuid" }).reason, "invalid-user");
});

test("rejects users without a verified TKA identity", () => {
  assert.equal(buildTkaPlayerProfile({ id: userId, app_metadata: { provider: "email" } }).reason, "not-tka-identity");
  assert.equal(buildTkaPlayerProfile({ id: userId, user_metadata: { provider: "custom:tka" } }).reason, "not-tka-identity");
});

test("creates a deterministic player-only profile for a verified TKA provider", () => {
  const result = buildTkaPlayerProfile({
    id: userId,
    app_metadata: { provider: "custom:tka" },
    user_metadata: { full_name: "  Siswa TKA   Kelas 6  " },
  });
  assert.equal(result.ok, true);
  assert.deepEqual(result.profile, {
    id: userId,
    username: "tka_7f2c4f7a0c134f84",
    display_name: "Siswa TKA Kelas 6",
    role: "player",
    class_id: null,
  });
});

test("accepts verified TKA identity in the provider list or identities array", () => {
  assert.equal(buildTkaPlayerProfile({ id: userId, app_metadata: { providers: ["email", "custom:tka"] } }).ok, true);
  assert.equal(buildTkaPlayerProfile({ id: userId, identities: [{ provider: "custom:tka" }] }).ok, true);
});

test("sanitizes and bounds display names without trusting role or class metadata", () => {
  const result = buildTkaPlayerProfile({
    id: userId,
    app_metadata: { provider: "custom:tka", role: "admin", class_id: "not-trusted" },
    user_metadata: { name: "A\nB" + "x".repeat(60) },
  });
  assert.equal(result.ok, true);
  assert.equal(result.profile.display_name.length, 40);
  assert.equal(result.profile.display_name.startsWith("A B"), true);
  assert.equal(result.profile.role, "player");
  assert.equal(result.profile.class_id, null);
});

test("uses a safe fallback display name", () => {
  const result = buildTkaPlayerProfile({ id: userId, app_metadata: { provider: "custom:tka" } });
  assert.equal(result.profile.display_name, "Pemain TKA");
});
