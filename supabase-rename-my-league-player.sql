-- Let a league member rename their own player name on games they appear in.
-- Run this once in the Supabase SQL editor. It does not change RLS policies.
-- Regular members cannot update league_games (only owner, co-leader, and ref can),
-- so nickname changes were silently dropping their old games. This function
-- updates only the caller's own name, and only in leagues where that name is
-- uniquely theirs.

create or replace function public.sinkd_rename_text_array(names jsonb, old_key text, new_name text)
returns jsonb
language plpgsql
immutable
set search_path = public
as $$
declare
  renamed jsonb;
begin
  if names is null or jsonb_typeof(names) <> 'array' then
    return coalesce(names, '[]'::jsonb);
  end if;

  select coalesce(
    jsonb_agg(
      case
        when jsonb_typeof(item) = 'string' and lower(btrim(item #>> '{}')) = old_key then to_jsonb(new_name)
        else item
      end
      order by ord
    ),
    '[]'::jsonb
  )
  into renamed
  from jsonb_array_elements(names) with ordinality as items(item, ord);

  return renamed;
end;
$$;

create or replace function public.sinkd_merge_stats(existing jsonb, incoming jsonb)
returns jsonb
language sql
immutable
set search_path = public
as $$
  select coalesce(
    (
      select jsonb_object_agg(merged.key, merged.value)
      from (
        select
          keys.key,
          case
            when jsonb_typeof(existing -> keys.key) = 'number'
              or jsonb_typeof(incoming -> keys.key) = 'number'
            then to_jsonb(
              coalesce((existing ->> keys.key)::numeric, 0) + coalesce((incoming ->> keys.key)::numeric, 0)
            )
            else coalesce(incoming -> keys.key, existing -> keys.key)
          end as value
        from (
          select distinct jsonb_object_keys(
            case when jsonb_typeof(existing) = 'object' then existing else '{}'::jsonb end
            || case when jsonb_typeof(incoming) = 'object' then incoming else '{}'::jsonb end
          ) as key
        ) keys
      ) merged
    ),
    '{}'::jsonb
  );
$$;

create or replace function public.sinkd_rename_stat_keys(stats jsonb, old_key text, new_name text)
returns jsonb
language plpgsql
immutable
set search_path = public
as $$
declare
  result jsonb := '{}'::jsonb;
  incoming jsonb := '{}'::jsonb;
  found boolean := false;
  entry record;
begin
  if stats is null or jsonb_typeof(stats) <> 'object' then
    return coalesce(stats, '{}'::jsonb);
  end if;

  for entry in select key, value from jsonb_each(stats)
  loop
    if lower(btrim(entry.key)) = old_key then
      found := true;
      incoming := public.sinkd_merge_stats(incoming, entry.value);
    else
      result := result || jsonb_build_object(entry.key, entry.value);
    end if;
  end loop;

  if not found then
    return result;
  end if;

  if result ? new_name then
    result := jsonb_set(
      result,
      array[new_name],
      public.sinkd_merge_stats(result -> new_name, incoming),
      true
    );
  else
    result := result || jsonb_build_object(new_name, incoming);
  end if;

  return result;
end;
$$;

create or replace function public.sinkd_rename_side(side jsonb, old_key text, new_name text)
returns jsonb
language plpgsql
immutable
set search_path = public
as $$
declare
  players jsonb;
  renamed_players jsonb;
  old_join text;
  new_join text;
  renamed_stats jsonb;
begin
  if side is null or jsonb_typeof(side) <> 'object' or jsonb_typeof(side -> 'players') <> 'array' then
    return side;
  end if;

  players := side -> 'players';
  renamed_players := public.sinkd_rename_text_array(players, old_key, new_name);
  if renamed_players is distinct from players then
    select string_agg(item #>> '{}', ' / ' order by ord)
      into old_join
    from jsonb_array_elements(players) with ordinality as items(item, ord);

    select string_agg(item #>> '{}', ' / ' order by ord)
      into new_join
    from jsonb_array_elements(renamed_players) with ordinality as items(item, ord);

    side := jsonb_set(side, '{players}', renamed_players, true);
    if coalesce(new_join, '') <> ''
       and lower(btrim(coalesce(side ->> 'name', ''))) = lower(btrim(coalesce(old_join, ''))) then
      side := jsonb_set(side, '{name}', to_jsonb(new_join), true);
    end if;
  end if;

  if jsonb_typeof(side -> 'playerStats') = 'object' then
    renamed_stats := public.sinkd_rename_stat_keys(side -> 'playerStats', old_key, new_name);
    if renamed_stats is distinct from (side -> 'playerStats') then
      side := jsonb_set(side, '{playerStats}', renamed_stats, true);
    end if;
  end if;

  return side;
end;
$$;

create or replace function public.sinkd_rename_game(game jsonb, old_key text, new_name text)
returns jsonb
language plpgsql
immutable
set search_path = public
as $$
declare
  teams jsonb := '[]'::jsonb;
  team jsonb;
  renamed_stats jsonb;
begin
  if game is null or jsonb_typeof(game) <> 'object' then
    return game;
  end if;

  if jsonb_typeof(game -> 'teams') = 'array' then
    for team in select value from jsonb_array_elements(game -> 'teams')
    loop
      teams := teams || jsonb_build_array(public.sinkd_rename_side(team, old_key, new_name));
    end loop;
    game := jsonb_set(game, '{teams}', teams, true);
  end if;

  if jsonb_typeof(game -> 'playerStats') = 'object' then
    renamed_stats := public.sinkd_rename_stat_keys(game -> 'playerStats', old_key, new_name);
    if renamed_stats is distinct from (game -> 'playerStats') then
      game := jsonb_set(game, '{playerStats}', renamed_stats, true);
    end if;
  end if;

  if lower(btrim(coalesce(game ->> 'selfSinkPlayer', ''))) = old_key then
    game := jsonb_set(game, '{selfSinkPlayer}', to_jsonb(new_name), true);
  end if;

  return game;
end;
$$;

create or replace function public.sinkd_rename_tournament(payload jsonb, old_key text, new_name text)
returns jsonb
language plpgsql
immutable
set search_path = public
as $$
declare
  result jsonb;
  teams jsonb := '[]'::jsonb;
  team jsonb;
  rounds jsonb := '[]'::jsonb;
  round jsonb;
  matches jsonb := '[]'::jsonb;
  match jsonb;
  games jsonb := '[]'::jsonb;
  game jsonb;
begin
  if payload is null or jsonb_typeof(payload) <> 'object' then
    return payload;
  end if;

  result := payload;

  if jsonb_typeof(payload -> 'teams') = 'array' then
    for team in select value from jsonb_array_elements(payload -> 'teams')
    loop
      teams := teams || jsonb_build_array(public.sinkd_rename_side(team, old_key, new_name));
    end loop;
    result := jsonb_set(result, '{teams}', teams, true);
  end if;

  if jsonb_typeof(payload -> 'rounds') = 'array' then
    for round in select value from jsonb_array_elements(payload -> 'rounds')
    loop
      matches := '[]'::jsonb;
      if jsonb_typeof(round -> 'matches') = 'array' then
        for match in select value from jsonb_array_elements(round -> 'matches')
        loop
          if jsonb_typeof(match) = 'object' then
            if jsonb_typeof(match -> 'teamA') = 'object' then
              match := jsonb_set(match, '{teamA}', public.sinkd_rename_side(match -> 'teamA', old_key, new_name), true);
            end if;
            if jsonb_typeof(match -> 'teamB') = 'object' then
              match := jsonb_set(match, '{teamB}', public.sinkd_rename_side(match -> 'teamB', old_key, new_name), true);
            end if;
            if jsonb_typeof(match -> 'winner') = 'object' then
              match := jsonb_set(match, '{winner}', public.sinkd_rename_side(match -> 'winner', old_key, new_name), true);
            end if;
            if jsonb_typeof(match -> 'game') = 'object' then
              match := jsonb_set(match, '{game}', public.sinkd_rename_game(match -> 'game', old_key, new_name), true);
            end if;
            if jsonb_typeof(match -> 'games') = 'array' then
              games := '[]'::jsonb;
              for game in select value from jsonb_array_elements(match -> 'games')
              loop
                games := games || jsonb_build_array(public.sinkd_rename_game(game, old_key, new_name));
              end loop;
              match := jsonb_set(match, '{games}', games, true);
            end if;
          end if;
          matches := matches || jsonb_build_array(match);
        end loop;
        round := jsonb_set(round, '{matches}', matches, true);
      end if;
      rounds := rounds || jsonb_build_array(round);
    end loop;
    result := jsonb_set(result, '{rounds}', rounds, true);
  end if;

  return result;
end;
$$;

create or replace function public.rename_my_league_player_name(old_name text, new_name text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  caller uuid := auth.uid();
  clean_old text := btrim(coalesce(old_name, ''));
  clean_new text := btrim(coalesce(new_name, ''));
  old_key text := lower(clean_old);
  updated_count integer := 0;
  game_row public.league_games%rowtype;
  next_team_a text[];
  next_team_b text[];
  next_stats jsonb;
  next_self text;
  tournament_row public.league_tournaments%rowtype;
  next_data jsonb;
begin
  if caller is null then
    raise exception 'Not authenticated';
  end if;

  if clean_old = '' or clean_new = '' or old_key = lower(clean_new) then
    return 0;
  end if;

  if char_length(clean_old) > 200 or char_length(clean_new) > 200 then
    raise exception 'Player name is too long';
  end if;

  for game_row in
    select g.*
    from public.league_games g
    where exists (
      select 1
      from public.league_members lm
      where lm.league_id = g.league_id
        and lm.user_id = caller
        and lm.role <> 'pending'
        and (
          lower(btrim(coalesce(lm.display_name, ''))) = old_key
          or lower(btrim(coalesce(lm.nickname, ''))) = old_key
        )
        and not exists (
          select 1
          from public.league_members other
          where other.league_id = lm.league_id
            and other.id <> lm.id
            and other.role <> 'pending'
            and (
              lower(btrim(coalesce(other.display_name, ''))) = old_key
              or lower(btrim(coalesce(other.nickname, ''))) = old_key
            )
        )
    )
    and (
      exists (
        select 1
        from unnest(coalesce(g.team_a_players, '{}'::text[]) || coalesce(g.team_b_players, '{}'::text[])) as player_name
        where lower(btrim(player_name)) = old_key
      )
      or lower(btrim(coalesce(g.self_sink_player, ''))) = old_key
      or exists (
        select 1
        from jsonb_object_keys(
          case when jsonb_typeof(g.player_stats) = 'object' then g.player_stats else '{}'::jsonb end
        ) as stat_key
        where lower(btrim(stat_key)) = old_key
      )
    )
    for update
  loop
    select coalesce(array_agg(renamed order by ord), '{}'::text[])
      into next_team_a
    from (
      select
        u.ord,
        case when lower(btrim(u.player_name)) = old_key then clean_new else u.player_name end as renamed
      from unnest(coalesce(game_row.team_a_players, '{}'::text[])) with ordinality as u(player_name, ord)
    ) renamed_players;

    select coalesce(array_agg(renamed order by ord), '{}'::text[])
      into next_team_b
    from (
      select
        u.ord,
        case when lower(btrim(u.player_name)) = old_key then clean_new else u.player_name end as renamed
      from unnest(coalesce(game_row.team_b_players, '{}'::text[])) with ordinality as u(player_name, ord)
    ) renamed_players;

    next_stats := public.sinkd_rename_stat_keys(
      case when jsonb_typeof(game_row.player_stats) = 'object' then game_row.player_stats else '{}'::jsonb end,
      old_key,
      clean_new
    );
    next_self := case
      when lower(btrim(coalesce(game_row.self_sink_player, ''))) = old_key then clean_new
      else coalesce(game_row.self_sink_player, '')
    end;

    update public.league_games
    set
      team_a_players = next_team_a,
      team_b_players = next_team_b,
      player_stats = next_stats,
      self_sink_player = next_self
    where id = game_row.id;

    updated_count := updated_count + 1;
  end loop;

  for tournament_row in
    select t.*
    from public.league_tournaments t
    where exists (
      select 1
      from public.league_members lm
      where lm.league_id = t.league_id
        and lm.user_id = caller
        and lm.role <> 'pending'
        and (
          lower(btrim(coalesce(lm.display_name, ''))) = old_key
          or lower(btrim(coalesce(lm.nickname, ''))) = old_key
        )
        and not exists (
          select 1
          from public.league_members other
          where other.league_id = lm.league_id
            and other.id <> lm.id
            and other.role <> 'pending'
            and (
              lower(btrim(coalesce(other.display_name, ''))) = old_key
              or lower(btrim(coalesce(other.nickname, ''))) = old_key
            )
        )
    )
    for update
  loop
    next_data := public.sinkd_rename_tournament(tournament_row.data, old_key, clean_new);
    if next_data is distinct from tournament_row.data then
      update public.league_tournaments
      set data = next_data,
          updated_at = now()
      where id = tournament_row.id;
      updated_count := updated_count + 1;
    end if;
  end loop;

  return updated_count;
end;
$$;

revoke all on function public.sinkd_rename_text_array(jsonb, text, text) from public;
revoke all on function public.sinkd_merge_stats(jsonb, jsonb) from public;
revoke all on function public.sinkd_rename_stat_keys(jsonb, text, text) from public;
revoke all on function public.sinkd_rename_side(jsonb, text, text) from public;
revoke all on function public.sinkd_rename_game(jsonb, text, text) from public;
revoke all on function public.sinkd_rename_tournament(jsonb, text, text) from public;
revoke all on function public.rename_my_league_player_name(text, text) from public;

do $$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    execute 'revoke all on function public.sinkd_rename_text_array(jsonb, text, text) from anon';
    execute 'revoke all on function public.sinkd_merge_stats(jsonb, jsonb) from anon';
    execute 'revoke all on function public.sinkd_rename_stat_keys(jsonb, text, text) from anon';
    execute 'revoke all on function public.sinkd_rename_side(jsonb, text, text) from anon';
    execute 'revoke all on function public.sinkd_rename_game(jsonb, text, text) from anon';
    execute 'revoke all on function public.sinkd_rename_tournament(jsonb, text, text) from anon';
    execute 'revoke all on function public.rename_my_league_player_name(text, text) from anon';
  end if;

  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    execute 'revoke all on function public.sinkd_rename_text_array(jsonb, text, text) from authenticated';
    execute 'revoke all on function public.sinkd_merge_stats(jsonb, jsonb) from authenticated';
    execute 'revoke all on function public.sinkd_rename_stat_keys(jsonb, text, text) from authenticated';
    execute 'revoke all on function public.sinkd_rename_side(jsonb, text, text) from authenticated';
    execute 'revoke all on function public.sinkd_rename_game(jsonb, text, text) from authenticated';
    execute 'revoke all on function public.sinkd_rename_tournament(jsonb, text, text) from authenticated';
    execute 'revoke all on function public.rename_my_league_player_name(text, text) from authenticated';
    execute 'grant execute on function public.rename_my_league_player_name(text, text) to authenticated';
  end if;
end $$;

notify pgrst, 'reload schema';
