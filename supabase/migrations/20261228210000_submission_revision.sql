-- A submission can now be marked in two places at once: by the AI after the student submits, and by
-- the teacher. Each write to a row moves its revision on, so a writer that read an older row knows
-- to read it again instead of writing over the other's mark.
alter table public.submissions add column revision integer not null default 0;

create or replace function public.submissions_revision()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.revision := old.revision + 1;
  return new;
end $$;

revoke execute on function public.submissions_revision() from public, anon, authenticated;

-- After submissions_guard (triggers run in name order), so the guard sees the row as it was sent.
create trigger submissions_revision
  before update on public.submissions
  for each row execute function public.submissions_revision();
