-- 10 Dec 2026: rebuild gradileo.com once a day without GitHub Actions.
--
-- The public lesson pages list the explainer videos uploaded to YouTube, which the build reads
-- from the video_links table, so the site is rebuilt every morning to show the day's uploads. The
-- daily run of the GitHub deploy workflow used to do this; now the database calls the Cloudflare
-- Workers Builds deploy hook of the gradileo Worker (docs/SETUP.md, "3.1 Hosting on Cloudflare").
-- The hook's address is a secret, kept in Vault as gradileo_site_deploy_hook; until it is stored
-- there the job does nothing.
create or replace function public.rebuild_site()
returns void language plpgsql security definer set search_path = '' as $$
declare
  hook text;
begin
  begin
    execute 'select decrypted_secret from vault.decrypted_secrets where name = $1' into hook using 'gradileo_site_deploy_hook';
  exception when others then
    return;
  end;
  if hook is null or hook = '' then
    return;
  end if;
  execute 'select net.http_post(url := $1, headers := $2, body := $3)'
    using hook, jsonb_build_object('Content-Type', 'application/json'), '{}'::jsonb;
end $$;

revoke execute on function public.rebuild_site() from public, anon, authenticated;

do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron')
     and exists (select 1 from pg_extension where extname = 'pg_net') then
    execute $cron$select cron.schedule('gradileo-rebuild-site', '23 5 * * *', 'select public.rebuild_site()')$cron$;
  else
    raise notice 'pg_cron or pg_net is not available here; the site is not rebuilt daily.';
  end if;
end $$;
