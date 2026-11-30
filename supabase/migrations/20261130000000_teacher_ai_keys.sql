-- A teacher's own AI key (30 November 2026, the owner's request): Gradileo's AI runs on the
-- platform's MiniMax key with a cap for teachers (40 questions a draft). A teacher who brings their
-- own key for a service they choose (OpenAI, Anthropic, Gemini, MiniMax, Z.ai, Kimi, Ollama and
-- others, see engine/ai/providers.ts) has their AI work sent there, billed to them, without the cap.
--
-- The key is encrypted (AES-GCM) by the ai-agent Edge Function before it is stored, and only that
-- function, with the service role, reads or writes this table. A teacher sees their own row's
-- service, model and the key's last characters through the function, never the key itself.

create table public.teacher_ai_keys (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  provider text not null check (char_length(provider) <= 40),
  model text not null check (char_length(model) <= 120),
  base_url text not null check (char_length(base_url) <= 300),
  -- base64 of the 12-byte IV followed by the AES-GCM ciphertext; empty for a service with no key.
  key_ciphertext text not null default '' check (char_length(key_ciphertext) <= 2000),
  -- The key's last four characters, to show which key is saved.
  key_hint text not null default '' check (char_length(key_hint) <= 8),
  updated_at timestamptz not null default now()
);
comment on table public.teacher_ai_keys is 'A teacher''s own AI service and encrypted key; written and read only by the ai-agent Edge Function.';

alter table public.teacher_ai_keys enable row level security;
-- No policies: only the service role reaches this table.
revoke all on public.teacher_ai_keys from anon, authenticated;
