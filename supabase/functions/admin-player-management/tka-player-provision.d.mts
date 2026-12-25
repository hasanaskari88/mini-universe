export type TkaPlayerProfile = {
  id: string;
  username: string;
  display_name: string;
  role: "player";
  class_id: null;
};
export type TkaPlayerProfileResult =
  | { ok: true; profile: TkaPlayerProfile }
  | { ok: false; reason: string };
export declare function buildTkaPlayerProfile(user: unknown): TkaPlayerProfileResult;
