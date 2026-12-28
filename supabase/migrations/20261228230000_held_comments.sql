-- Comments on answers whose results are held until the due date. A student can read their own
-- submission row through the API, so a comment kept in `responses` would reach them early and could
-- give the answer away. It waits here instead: the class teacher reads it at once, and the student
-- only when the results are theirs to see (the due date has passed, or the teacher returned the
-- attempt). Only the grade-submission function writes here.
create table public.held_comments (
  submission_id uuid not null references public.submissions (id) on delete cascade,
  question integer not null check (question >= 0 and question < 200),
  comment text not null check (char_length(comment) between 1 and 4000),
  updated_at timestamptz not null default now(),
  primary key (submission_id, question)
);

-- The same release rule as the worked answers (assignment_contents). Definer rights so that what
-- the caller can see of the assignment does not change the answer.
create or replace function public.can_read_held_comments(p_submission uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
    from public.submissions s
    left join public.assignments a on a.id = s.assignment_id
    where s.id = p_submission
      and (
        public.is_teacher_of(s.class_id)
        or (
          s.student_id = (select auth.uid())
          and (
            s.assignment_id is null
            or coalesce(a.settings ->> 'feedback', 'instant') <> 'after_due'
            or a.due_at is null
            or a.due_at <= now()
            or (s.status = 'returned' and s.reopened_at is null)
          )
        )
      )
  );
$$;

revoke execute on function public.can_read_held_comments(uuid) from public, anon;
grant execute on function public.can_read_held_comments(uuid) to authenticated;

alter table public.held_comments enable row level security;
revoke all on public.held_comments from anon, authenticated;
grant select on public.held_comments to authenticated;
create policy held_comments_select on public.held_comments for select to authenticated
  using (public.can_read_held_comments(submission_id));

-- Saves a marked attempt and its held comments in one step, so that a mark is never left without
-- its explanation. Only goes through if the row is still at the revision the caller read. A comment
-- of null removes the held one; with p_keep_existing a comment that is already held stays.
create or replace function public.save_marks(p_id uuid, p_revision integer, p_row jsonb, p_held jsonb, p_keep_existing boolean)
returns setof public.submissions language plpgsql set search_path = '' as $$
declare
  saved public.submissions;
  h record;
begin
  update public.submissions set
    responses = p_row -> 'responses',
    score = (p_row ->> 'score')::numeric,
    max_score = (p_row ->> 'max_score')::numeric,
    percent = (p_row ->> 'percent')::numeric,
    pending_manual = (p_row ->> 'pending_manual')::integer,
    status = p_row ->> 'status'
  where id = p_id and revision = p_revision
  returning * into saved;
  if not found then
    return;
  end if;
  for h in select * from jsonb_to_recordset(p_held) as x(question integer, comment text) loop
    if h.comment is null then
      delete from public.held_comments c where c.submission_id = p_id and c.question = h.question;
    else
      insert into public.held_comments as c (submission_id, question, comment) values (p_id, h.question, h.comment)
      on conflict (submission_id, question) do update set comment = excluded.comment, updated_at = now() where not p_keep_existing;
    end if;
  end loop;
  return next saved;
end $$;

revoke execute on function public.save_marks(uuid, integer, jsonb, jsonb, boolean) from public, anon, authenticated;
grant execute on function public.save_marks(uuid, integer, jsonb, jsonb, boolean) to service_role;
