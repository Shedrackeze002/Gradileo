/**
 * Minimal MiniMax Chat Completions client (OpenAI-compatible endpoint), and the same call for the
 * services a teacher can bring their own key for (engine/ai/providers.ts): `provider` picks the
 * service, and every caller keeps calling `minimaxChat`.
 * Runs in Deno (Supabase Edge Functions) and in the browser.
 *
 * Docs: https://platform.minimax.io/docs/api-reference/text-chat-openai
 */
import { PROVIDERS, type ProviderId } from './providers.ts';

export interface MiniMaxConfig {
  apiKey: string;
  /** The service, when a teacher brought their own key; MiniMax when missing. */
  provider?: ProviderId;
  /** Default: MiniMax-M3.1-Flash */
  model?: string;
  /** Default: https://api.minimax.io (international). Mainland China: https://api.minimax.cn */
  baseUrl?: string;
  /** low | medium | high | xhigh | max — lower is faster and cheaper. */
  reasoningEffort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
  maxTokens?: number;
  temperature?: number;
  timeoutMs?: number;
}

export const DEFAULT_MODEL = 'MiniMax-M3.1-Flash';
export const DEFAULT_BASE_URL = 'https://api.minimax.io';

/** A piece of a message: text, or an image as a data URL (PNG or JPEG) for the model to read. */
export type ChatPart = { type: 'text'; text: string } | { type: 'image_url'; image_url: { url: string } };

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string | ChatPart[];
}

export interface ChatResult {
  content: string;
  model: string;
  usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number };
}

export async function minimaxChat(cfg: MiniMaxConfig, messages: ChatMessage[]): Promise<ChatResult> {
  if (cfg.provider && PROVIDERS[cfg.provider].kind !== 'minimax') return providerChat(cfg, messages);
  const url = `${(cfg.baseUrl ?? DEFAULT_BASE_URL).replace(/\/$/, '')}/v1/chat/completions`;
  const model = cfg.model ?? DEFAULT_MODEL;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), cfg.timeoutMs ?? 90_000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${cfg.apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages,
        temperature: cfg.temperature ?? 0.4,
        max_completion_tokens: cfg.maxTokens ?? 4000,
        reasoning_effort: cfg.reasoningEffort ?? 'low',
        // Keep the model's reasoning out of `content` (M3.1 Flash always reasons first).
        reasoning_split: true,
      }),
      signal: controller.signal,
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`MiniMax API error ${res.status}: ${text.slice(0, 400)}`);
    const json = JSON.parse(text) as {
      model?: string;
      choices?: Array<{ message?: { content?: string } }>;
      usage?: ChatResult['usage'];
      base_resp?: { status_code?: number; status_msg?: string };
    };
    if (json.base_resp && json.base_resp.status_code && json.base_resp.status_code !== 0) {
      throw new Error(`MiniMax API error ${json.base_resp.status_code}: ${json.base_resp.status_msg ?? ''}`);
    }
    const content = json.choices?.[0]?.message?.content ?? '';
    if (!content) throw new Error('MiniMax returned an empty response');
    return { content, model: json.model ?? model, usage: json.usage };
  } finally {
    clearTimeout(timer);
  }
}

/** A failed request's error, without echoing more of the service's reply than is useful. */
function apiError(label: string, status: number, text: string): Error {
  return new Error(`${label} API error ${status}: ${text.slice(0, 400)}`);
}

/** The text of a message, for services that take no images. */
const plain = (c: ChatMessage['content']): string => (typeof c === 'string' ? c : c.map((p) => (p.type === 'text' ? p.text : '')).join('\n'));

const THINKING_ROOM = 8000;

/** A chat request to a service a teacher brought their own key for: OpenAI-compatible or Anthropic. */
async function providerChat(cfg: MiniMaxConfig, messages: ChatMessage[]): Promise<ChatResult> {
  const preset = PROVIDERS[cfg.provider!];
  const base = (cfg.baseUrl || preset.baseUrl).replace(/\/+$/, '');
  const model = cfg.model || preset.example;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), cfg.timeoutMs ?? 90_000);
  try {
    if (preset.kind === 'anthropic') return await anthropicChat(base, model, cfg, messages, controller.signal);
    // OpenAI's reasoning models take max_completion_tokens and only the default temperature. OpenAI's
    // and Gemini's limits also count the model's thinking, so they get room for it on top (only the
    // tokens used are billed). Other services keep the limit asked for, since some refuse a larger one.
    const isOpenAi = cfg.provider === 'openai';
    const limit = (cfg.maxTokens ?? 4000) + (isOpenAi || cfg.provider === 'gemini' ? THINKING_ROOM : 0);
    const res = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(cfg.apiKey ? { Authorization: `Bearer ${cfg.apiKey}` } : {}) },
      body: JSON.stringify({
        model,
        messages,
        ...(isOpenAi ? { max_completion_tokens: limit } : { max_tokens: limit, temperature: cfg.temperature ?? 0.4 }),
      }),
      signal: controller.signal,
    });
    const text = await res.text();
    if (!res.ok) throw apiError(preset.label, res.status, text);
    const json = JSON.parse(text) as { model?: string; choices?: Array<{ message?: { content?: string | Array<{ text?: string }> } }>; usage?: ChatResult['usage'] };
    const raw = json.choices?.[0]?.message?.content;
    const content = typeof raw === 'string' ? raw : Array.isArray(raw) ? raw.map((p) => p.text ?? '').join('') : '';
    if (!content) throw new Error(`${preset.label} returned an empty response`);
    return { content, model: json.model ?? model, usage: json.usage };
  } finally {
    clearTimeout(timer);
  }
}

/** The Anthropic Messages API: the system prompt apart, images as base64 blocks, no temperature (newer models refuse it). */
async function anthropicChat(base: string, model: string, cfg: MiniMaxConfig, messages: ChatMessage[], signal: AbortSignal): Promise<ChatResult> {
  const system = messages.filter((m) => m.role === 'system').map((m) => plain(m.content)).join('\n\n');
  const turns = messages
    .filter((m) => m.role !== 'system')
    .map((m) => ({
      role: m.role,
      content:
        typeof m.content === 'string'
          ? m.content
          : m.content.map((p) => {
              if (p.type === 'text') return { type: 'text', text: p.text };
              const [, mediaType, data] = /^data:([^;]+);base64,(.*)$/.exec(p.image_url.url) ?? [];
              return { type: 'image', source: { type: 'base64', media_type: mediaType ?? 'image/png', data: data ?? '' } };
            }),
    }));
  const res = await fetch(`${base}/messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': cfg.apiKey,
      'anthropic-version': '2023-06-01',
      // Demo mode calls the API from the teacher's own browser with their own key.
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({ model, max_tokens: Math.max(cfg.maxTokens ?? 4000, 1024), ...(system ? { system } : {}), messages: turns }),
    signal,
  });
  const text = await res.text();
  if (!res.ok) throw apiError('Anthropic', res.status, text);
  const json = JSON.parse(text) as { model?: string; stop_reason?: string; content?: Array<{ type: string; text?: string }>; usage?: { input_tokens?: number; output_tokens?: number } };
  if (json.stop_reason === 'refusal') throw new Error('Anthropic declined the request');
  const content = (json.content ?? []).filter((b) => b.type === 'text').map((b) => b.text ?? '').join('');
  if (!content) throw new Error('Anthropic returned an empty response');
  return { content, model: json.model ?? model, usage: { prompt_tokens: json.usage?.input_tokens, completion_tokens: json.usage?.output_tokens } };
}
