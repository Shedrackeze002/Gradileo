/**
 * The AI services a teacher can bring their own key for ("bring your own key"). Gradileo's own AI
 * runs on MiniMax with the platform's key and is capped for teachers; a teacher who adds a key of
 * their own has their AI work sent to their chosen service and model, billed to them, without the
 * cap. Most services speak the OpenAI chat completions format; Anthropic and MiniMax have their own
 * clients. Every preset's address can be changed, for a self-hosted or regional endpoint.
 */

export const PROVIDER_IDS = ['openai', 'anthropic', 'gemini', 'minimax', 'zai', 'kimi', 'deepseek', 'openrouter', 'opencode', 'groq', 'mistral', 'ollama', 'custom'] as const;
export type ProviderId = (typeof PROVIDER_IDS)[number];

export interface ProviderPreset {
  id: ProviderId;
  label: string;
  /** The API's base address: chat requests go to `${baseUrl}/chat/completions` (`/messages` for Anthropic, `/v1/chat/completions` for MiniMax). */
  baseUrl: string;
  /** How requests are made. */
  kind: 'openai' | 'anthropic' | 'minimax';
  /** An example model name for the form's placeholder (the teacher types the model they want). */
  example: string;
  /** Where the teacher creates a key. */
  keysUrl?: string;
  /** A note shown under the form. */
  note?: string;
  /** Whether the service needs a key (an Ollama server may not). */
  keyOptional?: boolean;
}

export const PROVIDERS: Record<ProviderId, ProviderPreset> = {
  openai: { id: 'openai', label: 'OpenAI', baseUrl: 'https://api.openai.com/v1', kind: 'openai', example: 'gpt-5-mini', keysUrl: 'https://platform.openai.com/api-keys' },
  anthropic: { id: 'anthropic', label: 'Anthropic (Claude)', baseUrl: 'https://api.anthropic.com/v1', kind: 'anthropic', example: 'claude-sonnet-5-5', keysUrl: 'https://platform.claude.com/settings/keys' },
  gemini: { id: 'gemini', label: 'Google Gemini', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', kind: 'openai', example: 'gemini-2.5-flash', keysUrl: 'https://aistudio.google.com/apikey' },
  minimax: { id: 'minimax', label: 'MiniMax', baseUrl: 'https://api.minimax.io', kind: 'minimax', example: 'MiniMax-M3.1-Flash', keysUrl: 'https://platform.minimax.io' },
  zai: { id: 'zai', label: 'Z.ai (GLM)', baseUrl: 'https://api.z.ai/api/paas/v4', kind: 'openai', example: 'glm-4.6', keysUrl: 'https://z.ai/manage-apikey/apikey-list' },
  kimi: { id: 'kimi', label: 'Kimi (Moonshot AI)', baseUrl: 'https://api.moonshot.ai/v1', kind: 'openai', example: 'kimi-k2-turbo-preview', keysUrl: 'https://platform.moonshot.ai/console/api-keys' },
  deepseek: { id: 'deepseek', label: 'DeepSeek', baseUrl: 'https://api.deepseek.com/v1', kind: 'openai', example: 'deepseek-chat', keysUrl: 'https://platform.deepseek.com/api_keys' },
  openrouter: { id: 'openrouter', label: 'OpenRouter (many models)', baseUrl: 'https://openrouter.ai/api/v1', kind: 'openai', example: 'openai/gpt-5-mini', keysUrl: 'https://openrouter.ai/keys' },
  opencode: { id: 'opencode', label: 'OpenCode Zen', baseUrl: 'https://opencode.ai/zen/v1', kind: 'openai', example: 'qwen3-coder', keysUrl: 'https://opencode.ai/auth' },
  groq: { id: 'groq', label: 'Groq', baseUrl: 'https://api.groq.com/openai/v1', kind: 'openai', example: 'llama-3.3-70b-versatile', keysUrl: 'https://console.groq.com/keys' },
  mistral: { id: 'mistral', label: 'Mistral', baseUrl: 'https://api.mistral.ai/v1', kind: 'openai', example: 'mistral-medium-latest', keysUrl: 'https://console.mistral.ai/api-keys' },
  ollama: {
    id: 'ollama',
    label: 'Ollama',
    baseUrl: 'https://ollama.com/v1',
    kind: 'openai',
    example: 'gpt-oss:120b',
    keysUrl: 'https://ollama.com/settings/keys',
    keyOptional: true,
    note: 'Ollama Cloud works with a key. Your own Ollama server works only at a public https address: Gradileo’s server cannot reach a computer’s localhost.',
  },
  custom: { id: 'custom', label: 'Another OpenAI-compatible service', baseUrl: '', kind: 'openai', example: 'model-name', keyOptional: true, note: 'Any service that accepts OpenAI-style chat completions at the address you give.' },
};

export const isProviderId = (v: unknown): v is ProviderId => typeof v === 'string' && (PROVIDER_IDS as readonly string[]).includes(v);

/** A teacher's own AI settings, as sent by the browser: checked, trimmed and limited. Throws when unusable. */
export interface OwnAiSettings {
  provider: ProviderId;
  model: string;
  baseUrl: string;
  apiKey: string;
}

export function normalizeOwnAi(v: unknown): OwnAiSettings {
  const o = (v ?? {}) as Record<string, unknown>;
  if (!isProviderId(o.provider)) throw new Error('Choose an AI service.');
  const preset = PROVIDERS[o.provider];
  const model = typeof o.model === 'string' ? o.model.trim().slice(0, 120) : '';
  if (!model) throw new Error('Type the model to use.');
  const baseUrl = (typeof o.baseUrl === 'string' && o.baseUrl.trim() ? o.baseUrl.trim() : preset.baseUrl).replace(/\/+$/, '').slice(0, 300);
  if (!/^https:\/\/[^\s/?#]+\.[^\s/?#]+(\/[^\s?#]*)?$/i.test(baseUrl)) throw new Error('The address must be a public https address, such as https://api.example.com/v1.');
  if (/^https:\/\/(localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|\[)/i.test(baseUrl)) throw new Error('Gradileo’s server cannot reach a private or local address. Use a public https address.');
  const apiKey = typeof o.apiKey === 'string' ? o.apiKey.trim().slice(0, 400) : '';
  if (!apiKey && !preset.keyOptional) throw new Error('Paste your API key.');
  return { provider: o.provider, model, baseUrl, apiKey };
}

/** The last characters of a key, to show which key is saved without showing the key. */
export const keyHint = (key: string): string => (key.length > 8 ? `…${key.slice(-4)}` : key ? '…' : '');
