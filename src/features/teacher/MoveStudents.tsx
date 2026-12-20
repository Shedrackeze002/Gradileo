import { useMemo, useState, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getCourse } from '@engine/curriculum/index.ts';
import { api } from '@/data/index.ts';
import { qk, useClasses, useRoster } from '@/data/hooks.ts';
import type { ClassRoom, Profile } from '@/data/types.ts';
import { Avatar, Button, Checkbox, Modal, Select, Spinner, useToast } from '@/components/ui/index.ts';
import { cn } from '@/lib/cn.ts';

export type TransferMode = 'move' | 'add';

/** How a class is named in a list of the teacher's classes. */
export function classLabel(c: ClassRoom): string {
  const course = getCourse(c.courseId)?.shortTitle;
  return [c.name, c.section, course && course !== c.name ? course : null, c.archived ? 'archived' : null].filter(Boolean).join(' · ');
}

function plural(n: number, word: string) {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

/** Move (leave the first class) or add (stay in both); says what happens to past work. */
export function TransferModeChoice({ mode, onChange, fromName, toName }: { mode: TransferMode; onChange: (m: TransferMode) => void; fromName: string; toName: string }) {
  const options: Array<{ value: TransferMode; title: string; body: string }> = [
    { value: 'move', title: 'Move', body: `They leave ${fromName} and join ${toName}.` },
    { value: 'add', title: 'Add to both', body: `They join ${toName} and stay in ${fromName}.` },
  ];
  return (
    <fieldset>
      <legend className="label">What should happen</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn('flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-sm transition', mode === o.value ? 'border-brand bg-brand-50/60 ring-2 ring-brand/15' : 'border-line hover:border-line-strong')}
          >
            <input type="radio" name="transfer-mode" value={o.value} checked={mode === o.value} onChange={() => onChange(o.value)} className="mt-0.5 h-4 w-4 accent-[rgb(var(--brand))]" />
            <span>
              <span className="block font-semibold text-ink">{o.title}</span>
              <span className="block text-ink-3">{o.body}</span>
            </span>
          </label>
        ))}
      </div>
      <p className="mt-2 text-xs text-ink-3">
        Their past work and grades stay in {fromName}, where they were done, and you can still open them there. Skill mastery goes with the student. Each student gets a notification about the new class.
      </p>
    </fieldset>
  );
}

function useTransfer() {
  const qc = useQueryClient();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  async function run(from: ClassRoom, to: ClassRoom, studentIds: string[], mode: TransferMode): Promise<boolean> {
    setBusy(true);
    try {
      const n = await api().moveStudents({ fromClassId: from.id, toClassId: to.id, studentIds, keepInSource: mode === 'add' });
      await Promise.all([qc.invalidateQueries({ queryKey: qk.roster(from.id) }), qc.invalidateQueries({ queryKey: qk.roster(to.id) })]);
      toast({ kind: 'success', title: mode === 'move' ? `${plural(n, 'student')} moved to ${to.name}` : `${plural(n, 'student')} added to ${to.name}` });
      return true;
    } catch (e) {
      toast({ kind: 'error', title: mode === 'move' ? 'Could not move the students' : 'Could not add the students', body: (e as Error).message });
      return false;
    } finally {
      setBusy(false);
    }
  }
  return { busy, run };
}

/** From the Students page: the chosen students go to another of the teacher's active classes. */
export function MoveStudentsModal({ from, students, onClose, onDone }: { from: ClassRoom; students: Profile[]; onClose: () => void; onDone?: () => void }) {
  const classes = useClasses();
  const targets = useMemo(() => (classes.data ?? []).filter((c) => c.kind === 'teacher' && !c.archived && c.id !== from.id), [classes.data, from.id]);
  const [toId, setToId] = useState('');
  const [mode, setMode] = useState<TransferMode>('move');
  const { busy, run } = useTransfer();
  const to = targets.find((c) => c.id === toId) ?? null;

  return (
    <Modal
      open
      onClose={onClose}
      title={students.length === 1 ? `Move ${students[0].fullName} to another class` : `Move ${plural(students.length, 'student')} to another class`}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            disabled={!to}
            loading={busy}
            onClick={async () => {
              if (to && (await run(from, to, students.map((s) => s.id), mode))) {
                onDone?.();
                onClose();
              }
            }}
          >
            {mode === 'move' ? 'Move' : 'Add'} {plural(students.length, 'student')}
          </Button>
        </>
      }
    >
      {classes.isLoading ? (
        <Spinner />
      ) : targets.length === 0 ? (
        <div className="space-y-3 text-sm text-ink-2">
          <p>You have no other active class to move them to. Create the class first, for example Grade 5, then come back here.</p>
          <Button to="/t/new-class" variant="secondary">
            Create a class
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2" aria-label="Chosen students">
            {students.map((s) => (
              <span key={s.id} className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 py-1 pl-1 pr-3 text-sm">
                <Avatar name={s.fullName} color={s.avatarColor} size={22} />
                {s.fullName}
              </span>
            ))}
          </div>
          <Select label="New class" value={toId} onChange={(e) => setToId(e.target.value)}>
            <option value="">Choose a class</option>
            {targets.map((c) => (
              <option key={c.id} value={c.id}>
                {classLabel(c)}
              </option>
            ))}
          </Select>
          <TransferModeChoice mode={mode} onChange={setMode} fromName={from.name} toName={to?.name ?? 'the new class'} />
        </div>
      )}
    </Modal>
  );
}

/**
 * Inside "Add students": pick students from another of the teacher's classes and bring them here.
 * Returns the modal's body and its footer button, so the button stays in view on a phone.
 */
export function useFromAnotherClass(to: ClassRoom, onDone: () => void): { body: ReactNode; footer: ReactNode } {
  const classes = useClasses();
  const sources = useMemo(() => (classes.data ?? []).filter((c) => c.kind === 'teacher' && c.id !== to.id).sort((a, b) => Number(a.archived) - Number(b.archived) || a.name.localeCompare(b.name)), [classes.data, to.id]);
  const [fromId, setFromId] = useState('');
  const from = sources.find((c) => c.id === fromId) ?? null;
  const roster = useRoster(from?.id);
  const here = useRoster(to.id);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [mode, setMode] = useState<TransferMode>('move');
  const [q, setQ] = useState('');
  const { busy, run } = useTransfer();
  const already = new Set((here.data ?? []).map((s) => s.id));
  const list = (roster.data ?? []).filter((s) => !q || s.fullName.toLowerCase().includes(q.toLowerCase()) || (s.username ?? '').includes(q.toLowerCase()));
  const pickable = list.filter((s) => !already.has(s.id));
  const allPicked = pickable.length > 0 && pickable.every((s) => picked.has(s.id));

  function toggle(id: string, on: boolean) {
    setPicked((p) => {
      const next = new Set(p);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  const footer =
    from && sources.length > 0 ? (
      <Button
        disabled={picked.size === 0}
        loading={busy}
        onClick={async () => {
          if (await run(from, to, [...picked], mode)) {
            setPicked(new Set());
            onDone();
          }
        }}
      >
        {mode === 'move' ? 'Move' : 'Add'} {picked.size ? plural(picked.size, 'student') : 'students'} to {to.name}
      </Button>
    ) : null;

  if (classes.isLoading) return { body: <Spinner />, footer: null };
  if (sources.length === 0) return { body: <p className="text-sm text-ink-3">You have no other class yet. Students you teach in another class can be brought here once you have one.</p>, footer: null };

  const body = (
    <div className="space-y-4">
      <p className="text-sm text-ink-3">Choose one of your other classes, tick the students, and bring them into {to.name}. They keep their username and password.</p>
      <Select
        label="From class"
        value={fromId}
        onChange={(e) => {
          setFromId(e.target.value);
          setPicked(new Set());
        }}
      >
        <option value="">Choose a class</option>
        {sources.map((c) => (
          <option key={c.id} value={c.id}>
            {classLabel(c)}
          </option>
        ))}
      </Select>
      {from && (
        <>
          {roster.isLoading ? (
            <Spinner />
          ) : (roster.data ?? []).length === 0 ? (
            <p className="text-sm text-ink-3">{from.name} has no students.</p>
          ) : (
            <div className="rounded-xl border border-line">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-2/60 px-3 py-2">
                <Checkbox checked={allPicked} onChange={(on) => setPicked(on ? new Set([...picked, ...pickable.map((s) => s.id)]) : new Set([...picked].filter((id) => !pickable.some((s) => s.id === id))))} label={<span className="text-sm font-medium">Select all</span>} />
                <input className="input h-9 w-full max-w-[14rem] text-sm" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search students in the other class" />
              </div>
              <ul className="max-h-[40dvh] divide-y divide-line overflow-y-auto scrollbar-thin">
                {list.map((s) => (
                  <li key={s.id} className="px-3 py-2">
                    {already.has(s.id) ? (
                      <div className="flex items-center gap-2.5 text-sm text-ink-3">
                        <Avatar name={s.fullName} color={s.avatarColor} size={26} />
                        <span className="flex-1">{s.fullName}</span>
                        <span className="text-xs">Already in {to.name}</span>
                      </div>
                    ) : (
                      <Checkbox
                        checked={picked.has(s.id)}
                        onChange={(on) => toggle(s.id, on)}
                        label={
                          <span className="flex items-center gap-2.5">
                            <Avatar name={s.fullName} color={s.avatarColor} size={26} />
                            <span>
                              <span className="block text-sm font-medium">{s.fullName}</span>
                              {s.username && <span className="block text-xs text-ink-3">{s.username}</span>}
                            </span>
                          </span>
                        }
                      />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <TransferModeChoice mode={mode} onChange={setMode} fromName={from.name} toName={to.name} />
        </>
      )}
    </div>
  );
  return { body, footer };
}
