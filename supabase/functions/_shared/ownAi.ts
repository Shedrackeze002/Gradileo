/**
 * A teacher's own AI key (supabase/migrations/20261130000000_teacher_ai_keys.sql): saved encrypted,
 * read back only here, and used in place of the platform's MiniMax key for that teacher's AI work.
 *
 * The key is encrypted with AES-GCM under a key derived (HKDF-SHA-256) from the AI_KEY_SECRET
 * secret, or, when that is not set, from the service role key the function already holds. A new
 * secret makes saved keys unreadable: teachers are then asked to add their key again.
 */
import type { MiniMaxConfig } from './engine/ai/minimax.ts';
import { isProviderId, keyHint, type OwnAiSettings, type ProviderId } from './engine/ai/providers.ts';
import type { Db } from './db.ts';

let cryptoKey: Promise<CryptoKey> | null = null;

function aesKey(): Promise<CryptoKey> {
  cryptoKey ??= (async () => {
    const secret = Deno.env.get('AI_KEY_SECRET') || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
    if (!secret) throw new Error('No secret to encrypt AI keys with.');
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), 'HKDF', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new TextEncoder().encode('gradileo-teacher-ai-keys'), info: new TextEncoder().encode('v1') }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  })();
  return cryptoKey;
}

const toB64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));
const fromB64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function encrypt(plain: string): Promise<string> {
  if (!plain) return '';
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await aesKey(), new TextEncoder().encode(plain)));
  const out = new Uint8Array(iv.length + data.length);
  out.set(iv);
  out.set(data, iv.length);
  return toB64(out);
}

async function decrypt(stored: string): Promise<string | null> {
  if (!stored) return '';
  try {
    const bytes = fromB64(stored);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, await aesKey(), bytes.slice(12));
    return new TextDecoder().decode(plain);
  } catch {
    return null;
  }
}

interface Row {
  provider: string;
  model: string;
  base_url: string;
  key_ciphertext: string;
  key_hint: string;
  updated_at: string;
}

/** What a teacher sees of their saved key: the service, model and address, and the key's last characters. */
export interface OwnAiInfo {
  provider: ProviderId;
  model: string;
  baseUrl: string;
  hint: string;
  updatedAt: string;
}

async function row(db: Db, userId: string): Promise<Row | null> {
  const { data } = await db.from('teacher_ai_keys').select('provider, model, base_url, key_ciphertext, key_hint, updated_at').eq('user_id', userId).maybeSingle();
  return (data as Row | null) ?? null;
}

/** The teacher's saved service, or null when they have none or its key can no longer be read (they add it again). */
export async function ownAiInfo(db: Db, userId: string): Promise<OwnAiInfo | null> {
  const r = await row(db, userId);
  if (!r || !isProviderId(r.provider) || (await decrypt(r.key_ciphertext)) === null) return null;
  return { provider: r.provider, model: r.model, baseUrl: r.base_url, hint: r.key_hint, updatedAt: r.updated_at };
}

/** The teacher's own AI, ready to call, or null when they have none (or it can no longer be read). */
export async function ownAiConfig(db: Db, userId: string): Promise<MiniMaxConfig | null> {
  const r = await row(db, userId);
  if (!r || !isProviderId(r.provider)) return null;
  const apiKey = await decrypt(r.key_ciphertext);
  if (apiKey === null) return null;
  return { provider: r.provider, apiKey, model: r.model, baseUrl: r.base_url };
}

/** The saved key, for keeping it when the teacher changes only the model or address. */
export async function savedKey(db: Db, userId: string, provider: ProviderId): Promise<string | null> {
  const r = await row(db, userId);
  if (!r || r.provider !== provider) return null;
  return await decrypt(r.key_ciphertext);
}

export async function saveOwnAi(db: Db, userId: string, s: OwnAiSettings): Promise<OwnAiInfo> {
  const rec = { user_id: userId, provider: s.provider, model: s.model, base_url: s.baseUrl, key_ciphertext: await encrypt(s.apiKey), key_hint: keyHint(s.apiKey), updated_at: new Date().toISOString() };
  const { error } = await db.from('teacher_ai_keys').upsert(rec);
  if (error) throw new Error(error.message);
  return { provider: s.provider, model: s.model, baseUrl: s.baseUrl, hint: rec.key_hint, updatedAt: rec.updated_at };
}

export async function deleteOwnAi(db: Db, userId: string): Promise<void> {
  const { error } = await db.from('teacher_ai_keys').delete().eq('user_id', userId);
  if (error) throw new Error(error.message);
}
