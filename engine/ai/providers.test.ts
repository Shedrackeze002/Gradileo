import { afterEach, describe, expect, it, vi } from 'vitest';
import { keyHint, normalizeOwnAi, PROVIDER_IDS, PROVIDERS } from './providers.ts';
import { minimaxChat } from './minimax.ts';
import { testAi } from './index.ts';

describe('normalizeOwnAi', () => {
  it('fills the preset address and trims what the teacher typed', () => {
    expect(normalizeOwnAi({ provider: 'openai', model: '  gpt-5-mini ', apiKey: ' sk-abc ' })).toEqual({ provider: 'openai', model: 'gpt-5-mini', baseUrl: 'https://api.openai.com/v1', apiKey: 'sk-abc' });
    expect(normalizeOwnAi({ provider: 'zai', model: 'glm-4.6', apiKey: 'k', baseUrl: 'https://open.bigmodel.cn/api/paas/v4/' }).baseUrl).toBe('https://open.bigmodel.cn/api/paas/v4');
  });

  it('refuses an unknown service, a missing model or a missing key', () => {
    expect(() => normalizeOwnAi({ provider: 'nope', model: 'm', apiKey: 'k' })).toThrow(/Choose an AI service/);
    expect(() => normalizeOwnAi({ provider: 'openai', model: ' ', apiKey: 'k' })).toThrow(/model/);
    expect(() => normalizeOwnAi({ provider: 'anthropic', model: 'claude-sonnet-5-5', apiKey: '' })).toThrow(/API key/);
  });

  it('lets Ollama and custom services go without a key, but a custom one needs an address', () => {
    expect(normalizeOwnAi({ provider: 'ollama', model: 'gpt-oss:120b' }).apiKey).toBe('');
    expect(() => normalizeOwnAi({ provider: 'custom', model: 'm' })).toThrow(/public https address/);
  });

  it('refuses plain http and private or local addresses, which the server cannot or must not reach', () => {
    for (const baseUrl of ['http://api.example.com/v1', 'https://localhost:11434/v1', 'https://127.0.0.1/v1', 'https://192.168.1.5/v1', 'https://10.0.0.2/v1', 'https://172.20.0.1/v1', 'https://169.254.169.254/latest', 'https://[::1]/v1']) {
      expect(() => normalizeOwnAi({ provider: 'custom', model: 'm', baseUrl }), baseUrl).toThrow();
    }
  });

  it('has a preset for every service the owner asked for', () => {
    for (const id of ['openai', 'anthropic', 'ollama', 'minimax', 'zai', 'kimi', 'opencode', 'gemini'] as const) expect(PROVIDER_IDS).toContain(id);
    for (const id of PROVIDER_IDS) expect(PROVIDERS[id].id).toBe(id);
  });

  it('shows only the end of a key', () => {
    expect(keyHint('sk-1234567890abcd')).toBe('…abcd');
    expect(keyHint('short')).toBe('…');
    expect(keyHint('')).toBe('');
  });
});

describe('own AI requests', () => {
  afterEach(() => vi.unstubAllGlobals());

  function stub(reply: unknown, status = 200) {
    const fetchMock = vi.fn(async (_url: string, _init: RequestInit) => new Response(JSON.stringify(reply), { status }));
    vi.stubGlobal('fetch', fetchMock);
    return fetchMock;
  }
  const sent = (m: ReturnType<typeof stub>) => ({ url: m.mock.calls[0][0], init: m.mock.calls[0][1], body: JSON.parse(String(m.mock.calls[0][1].body)) });

  it('sends OpenAI-compatible services a chat completion with the bearer key', async () => {
    const m = stub({ model: 'glm-4.6', choices: [{ message: { content: 'OK' } }] });
    const res = await minimaxChat({ provider: 'zai', apiKey: 'zk', model: 'glm-4.6', baseUrl: 'https://api.z.ai/api/paas/v4', maxTokens: 500 }, [{ role: 'user', content: 'hi' }]);
    const { url, init, body } = sent(m);
    expect(url).toBe('https://api.z.ai/api/paas/v4/chat/completions');
    expect((init.headers as Record<string, string>).Authorization).toBe('Bearer zk');
    expect(body).toMatchObject({ model: 'glm-4.6', max_tokens: 500, temperature: 0.4 });
    expect(res).toMatchObject({ content: 'OK', model: 'glm-4.6' });
  });

  it('gives OpenAI max_completion_tokens with room for reasoning and no temperature', async () => {
    const m = stub({ choices: [{ message: { content: 'OK' } }] });
    await minimaxChat({ provider: 'openai', apiKey: 'sk', model: 'gpt-5-mini', maxTokens: 1000 }, [{ role: 'user', content: 'hi' }]);
    const { url, body } = sent(m);
    expect(url).toBe('https://api.openai.com/v1/chat/completions');
    expect(body.max_completion_tokens).toBeGreaterThan(1000);
    expect(body).not.toHaveProperty('temperature');
    expect(body).not.toHaveProperty('max_tokens');
  });

  it('sends no Authorization header when the service needs no key', async () => {
    const m = stub({ choices: [{ message: { content: 'OK' } }] });
    await minimaxChat({ provider: 'ollama', apiKey: '', model: 'gpt-oss:120b', baseUrl: 'https://ollama.example.org/v1' }, [{ role: 'user', content: 'hi' }]);
    expect(sent(m).init.headers).not.toHaveProperty('Authorization');
  });

  it('uses the Anthropic Messages API: system apart, images as base64 blocks, text blocks joined', async () => {
    const m = stub({ model: 'claude-sonnet-5-5', stop_reason: 'end_turn', content: [{ type: 'text', text: 'O' }, { type: 'text', text: 'K' }], usage: { input_tokens: 5, output_tokens: 1 } });
    const res = await minimaxChat({ provider: 'anthropic', apiKey: 'ak', model: 'claude-sonnet-5-5', baseUrl: 'https://api.anthropic.com/v1' }, [
      { role: 'system', content: 'Be brief.' },
      { role: 'user', content: [{ type: 'text', text: 'Mark this' }, { type: 'image_url', image_url: { url: 'data:image/jpeg;base64,AAAA' } }] },
    ]);
    const { url, init, body } = sent(m);
    expect(url).toBe('https://api.anthropic.com/v1/messages');
    expect(init.headers).toMatchObject({ 'x-api-key': 'ak', 'anthropic-version': '2023-06-01' });
    expect(body.system).toBe('Be brief.');
    expect(body).not.toHaveProperty('temperature');
    expect(body.messages).toEqual([{ role: 'user', content: [{ type: 'text', text: 'Mark this' }, { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: 'AAAA' } }] }]);
    expect(res).toMatchObject({ content: 'OK', usage: { prompt_tokens: 5, completion_tokens: 1 } });
  });

  it('treats an Anthropic refusal as a failure', async () => {
    stub({ stop_reason: 'refusal', content: [] });
    await expect(minimaxChat({ provider: 'anthropic', apiKey: 'ak', model: 'claude-sonnet-5-5' }, [{ role: 'user', content: 'hi' }])).rejects.toThrow(/declined/);
  });

  it('keeps sending MiniMax keys to MiniMax', async () => {
    const m = stub({ model: 'MiniMax-M3.1-Flash', choices: [{ message: { content: 'OK' } }] });
    await minimaxChat({ provider: 'minimax', apiKey: 'mk', model: 'MiniMax-M3.1-Flash', baseUrl: 'https://api.minimax.io' }, [{ role: 'user', content: 'hi' }]);
    expect(sent(m).url).toBe('https://api.minimax.io/v1/chat/completions');
  });

  it('testAi passes on a reply and throws the service’s error otherwise', async () => {
    stub({ model: 'deepseek-chat', choices: [{ message: { content: 'OK' } }] });
    await expect(testAi({ provider: 'deepseek', apiKey: 'dk', model: 'deepseek-chat' })).resolves.toBe('deepseek-chat');
    stub({ error: { message: 'Incorrect API key provided' } }, 401);
    await expect(testAi({ provider: 'deepseek', apiKey: 'bad', model: 'deepseek-chat' })).rejects.toThrow(/DeepSeek API error 401: .*Incorrect API key/);
  });
});
