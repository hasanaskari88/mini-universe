-- Keep new profile provisioning compatible with the current Avatar Studio constraint.
alter table public.game_profiles
  alter column avatar_config set default '{
    "genderStyle":"masculine",
    "skinColor":"#f5c49e",
    "hairStyle":"short",
    "hairColor":"#49352e",
    "eyeColor":"#3b5273",
    "shirtColor":"#ff875f",
    "pantsColor":"#344b70",
    "shoeColor":"#f7f8ff",
    "outfitStyle":"tee",
    "accessory":"cap",
    "accessoryColor":"#ffd45c"
  }'::jsonb;

-- Remove broad table privileges while retaining profile reads and approved self-edit columns.
revoke all privileges on table public.game_profiles from anon, authenticated;
revoke references (
  id, username, display_name, role, class_id, avatar_key,
  avatar_config, created_at, updated_at
) on table public.game_profiles from anon, authenticated;

grant select on table public.game_profiles to authenticated;
grant update (display_name, avatar_key, avatar_config, updated_at)
  on table public.game_profiles to authenticated;
