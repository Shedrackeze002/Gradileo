-- A teacher moves students they already teach from one of their classes into another (for example
-- a Grade 6 student who goes down to Grade 5), or adds them to the other class while they stay in
-- the first. Only the teacher of both classes can do it, and only into an active teacher's class.
--
-- Past work stays where it was done: submissions, grades and report cards keep the class they were
-- made in, so the old class's records do not change, and the teacher can still open them. Skill
-- mastery belongs to the student, so it goes with them. Each student who arrives in a class is told
-- in their notifications, as when a teacher approves a request to join.

create or replace function public.move_students(p_from uuid, p_to uuid, p_student_ids uuid[], p_keep_in_source boolean default false)
returns integer language plpgsql security definer set search_path = '' as $$
declare
  me uuid := (select auth.uid());
  src public.classes;
  dst public.classes;
  ids uuid[];
  sid uuid;
  added boolean;
  n integer := 0;
begin
  select * into src from public.classes where id = p_from;
  select * into dst from public.classes where id = p_to;
  if src.id is null or dst.id is null or src.teacher_id is distinct from me or dst.teacher_id is distinct from me then
    raise exception 'You can only move students between your own classes.';
  end if;
  if src.id = dst.id then raise exception 'Choose a different class.'; end if;
  if dst.kind <> 'teacher' or dst.archived then raise exception 'Choose one of your active classes.'; end if;
  select coalesce(array_agg(distinct x), '{}') into ids from unnest(p_student_ids) x where x is not null;
  if cardinality(ids) = 0 then raise exception 'Choose at least one student.'; end if;
  if cardinality(ids) > 200 then raise exception 'Move at most 200 students at a time.'; end if;
  if exists (select 1 from unnest(ids) x where not exists (select 1 from public.enrollments e where e.class_id = src.id and e.student_id = x)) then
    raise exception 'Some of those students are not in %.', src.name;
  end if;

  foreach sid in array ids loop
    insert into public.enrollments (class_id, student_id) values (dst.id, sid) on conflict do nothing;
    added := found;
    if not p_keep_in_source then
      delete from public.enrollments where class_id = src.id and student_id = sid;
    end if;
    if added then
      insert into public.notifications (user_id, kind, title, body, link)
      values (sid, 'announcement', 'You are now in ' || dst.name,
        case when p_keep_in_source
          then 'Your teacher added you to ' || dst.name || '. You are still in ' || src.name || ' too.'
          else 'Your teacher moved you from ' || src.name || ' to ' || dst.name || '. Your earlier work is kept.'
        end, '/s');
    end if;
    n := n + 1;
  end loop;
  return n;
end $$;

revoke execute on function public.move_students(uuid, uuid, uuid[], boolean) from public, anon;
grant execute on function public.move_students(uuid, uuid, uuid[], boolean) to authenticated;
