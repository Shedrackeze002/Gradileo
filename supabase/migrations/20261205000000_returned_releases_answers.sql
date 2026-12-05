-- 5 Dec 2026: a teacher returned an exam before its due date and the student still could not see
-- the result, because results held until the due date ('after_due') ignored the return.
--
-- Returning an attempt now releases it early: the student who owns a returned attempt gets the
-- whole content (answers included), so the review of their answers can mark each question. Other
-- students keep waiting for the due date. A reopened attempt no longer counts, so it releases nothing.

create or replace function public.assignment_contents(p_ids uuid[])
returns table (id uuid, content jsonb)
language sql stable security definer set search_path = '' as $$
  select a.id,
    case
      when public.is_teacher_of(a.class_id) then a.content
      when coalesce(a.settings ->> 'feedback', 'instant') = 'instant' then a.content
      when exists (
        select 1 from public.submissions s
        where s.assignment_id = a.id and s.student_id = (select auth.uid()) and s.status <> 'in_progress'
      ) and (a.settings ->> 'feedback' <> 'after_due' or a.due_at is null or a.due_at <= now()) then a.content
      when exists (
        select 1 from public.submissions s
        where s.assignment_id = a.id and s.student_id = (select auth.uid()) and s.status = 'returned' and s.reopened_at is null
      ) then a.content
      else public.strip_answer_key(a.content)
    end
  from public.assignments a
  where a.id = any (p_ids[1:500])
    and (
      public.is_teacher_of(a.class_id)
      or (a.status = 'published' and (a.open_at is null or a.open_at <= now()) and public.is_enrolled(a.class_id)
          and (a.assigned_to is null or (select auth.uid()) = any (a.assigned_to)))
    );
$$;
