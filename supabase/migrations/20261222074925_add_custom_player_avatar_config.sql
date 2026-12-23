alter table public.game_profiles
  add column if not exists avatar_config jsonb not null default '{
    "skinColor":"#f5c49e",
    "hairStyle":"short",
    "hairColor":"#49352e",
    "eyeColor":"#3b5273",
    "shirtColor":"#ff875f",
    "pantsColor":"#344b70",
    "shoeColor":"#f7f8ff",
    "accessory":"cap"
  }'::jsonb;

alter table public.game_profiles
  drop constraint if exists game_profiles_avatar_config_valid;

alter table public.game_profiles
  add constraint game_profiles_avatar_config_valid check (
    jsonb_typeof(avatar_config) = 'object'
    and avatar_config->>'skinColor' in ('#f5c49e','#e8ae83','#c9875d','#75452f')
    and avatar_config->>'hairStyle' in ('short','curly','long','spiky')
    and avatar_config->>'hairColor' in ('#49352e','#211b25','#b87942','#d9d4ca')
    and avatar_config->>'eyeColor' in ('#3b5273','#2f795e','#553b86')
    and avatar_config->>'shirtColor' in ('#ff875f','#4f9cff','#39bd83','#a27aff','#f05f9b','#ffd45c')
    and avatar_config->>'pantsColor' in ('#344b70','#4c5d7d','#684b83','#34745f')
    and avatar_config->>'shoeColor' in ('#f7f8ff','#ffd45c','#ff875f','#344b70')
    and avatar_config->>'accessory' in ('none','cap','comet','leaf','star')
  );

grant update (display_name, avatar_key, avatar_config, updated_at)
on public.game_profiles to authenticated;
