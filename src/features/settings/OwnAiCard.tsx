import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Sparkles } from 'lucide-react';
import { PROVIDER_IDS, PROVIDERS, type ProviderId } from '@engine/ai/providers.ts';
import { MAX_DRAFT_QUESTIONS } from '@engine/ai/builder.ts';
import { api, demoApi } from '@/data/index.ts';
import { qk } from '@/data/hooks.ts';
import type { OwnAiInfo } from '@/data/api.ts';
import { Badge, Button, Card, CardBody, CardHeader, Input, Select, useToast } from '@/components/ui/index.ts';

/**
 * A teacher's own AI key ("bring your own key", the owner's decision of 30 November 2026). Gradileo
 * stays free: its own AI is capped for teachers (MAX_DRAFT_QUESTIONS questions a draft, and hourly
 * limits). A teacher who adds a key for a service they choose has their AI work sent there, billed
 * to them, without those limits. The key is tested with one small request before it is saved, and
 * the server keeps it encrypted; the teacher sees only its last characters.
 */
export function OwnAiCard() {
  const toast = useToast();
  const qc = useQueryClient();
  const demo = demoApi();
  const [own, setOwn] = useState<OwnAiInfo | null | undefined>(undefined);
  const [editing, setEditing] = useState(false);
  const [provider, setProvider] = useState<ProviderId>('openai');
  const [model, setModel] = useState('');
  const [baseUrl, setBaseUrl] = useState(PROVIDERS.openai.baseUrl);
  const [apiKey, setApiKey] = useState('');
  const [busy, setBusy] = useState<'save' | 'delete' | null>(null);

  useEffect(() => {
    let live = true;
    api()
      .getOwnAi()
      .then((o) => live && setOwn(o))
      .catch(() => live && setOwn(null));
    return () => {
      live = false;
    };
  }, []);

  const preset = PROVIDERS[provider];
  // Changing only the model or address keeps the saved key, so the key may be left blank then.
  const keepsKey = !!own && own.provider === provider && !!own.hint;

  function startEditing() {
    if (own) {
      setProvider(own.provider);
      setModel(own.model);
      setBaseUrl(own.baseUrl);
    }
    setApiKey('');
    setEditing(true);
  }

  function choose(id: ProviderId) {
    setProvider(id);
    setBaseUrl(PROVIDERS[id].baseUrl);
    setModel('');
    setApiKey('');
  }

  async function save() {
    setBusy('save');
    try {
      const saved = await api().saveOwnAi({ provider, model: model.trim(), baseUrl: baseUrl.trim(), apiKey: apiKey.trim() });
      setOwn(saved);
      setEditing(false);
      setApiKey('');
      await qc.invalidateQueries({ queryKey: qk.aiStatus });
      toast({ kind: 'success', title: 'Your AI key works', body: `Gradileo will use ${PROVIDERS[saved.provider].label} with ${saved.model} for your AI work.` });
    } catch (e) {
      toast({ kind: 'error', title: 'Not saved', body: (e as Error).message });
    } finally {
      setBusy(null);
    }
  }

  async function remove() {
    setBusy('delete');
    try {
      await api().deleteOwnAi();
      setOwn(null);
      setEditing(false);
      await qc.invalidateQueries({ queryKey: qk.aiStatus });
      toast({ kind: 'success', title: 'Key removed', body: 'Your AI work uses Gradileo’s AI again, with its limits.' });
    } catch (e) {
      toast({ kind: 'error', title: 'Could not remove the key', body: (e as Error).message });
    } finally {
      setBusy(null);
    }
  }

  return (
    <Card>
      <CardHeader
        title="Your own AI key"
        subtitle={`Gradileo’s AI is free to use, with limits for teachers: up to ${MAX_DRAFT_QUESTIONS} questions in one draft and a number of AI requests an hour. Add a key for an AI service you choose and your drafts, suggested marks, reports and class analyses go to that service and model instead, billed to your account there, without those limits.`}
        icon={<Sparkles className="h-5 w-5" />}
      />
      <CardBody className="space-y-4 pt-4">
        {own === undefined ? (
          <p className="text-sm text-ink-3">Loading…</p>
        ) : own && !editing ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm">
              <Badge tone="good">In use</Badge> <span className="font-medium">{PROVIDERS[own.provider].label}</span> with <code>{own.model}</code>
              {own.hint && <span className="text-ink-3"> · key {own.hint}</span>}
              <div className="mt-1 text-xs text-ink-3">{own.baseUrl}</div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={remove} loading={busy === 'delete'}>
                Remove
              </Button>
              <Button variant="secondary" onClick={startEditing}>
                Change
              </Button>
            </div>
          </div>
        ) : !editing ? (
          <div className="flex justify-end">
            <Button variant="secondary" onClick={startEditing}>
              Add your own AI key
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Select label="AI service" value={provider} onChange={(e) => choose(e.target.value as ProviderId)}>
                {PROVIDER_IDS.map((id) => (
                  <option key={id} value={id}>
                    {PROVIDERS[id].label}
                  </option>
                ))}
              </Select>
              <Input label="Model" value={model} onChange={(e) => setModel(e.target.value)} placeholder={preset.example} hint={`The model’s name as the service writes it, for example ${preset.example}.`} />
            </div>
            <Input
              label={preset.keyOptional ? 'API key (if the service needs one)' : 'API key'}
              type="password"
              autoComplete="off"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={keepsKey ? `Leave blank to keep the saved key (${own?.hint})` : 'Paste your key'}
              hint={
                preset.keysUrl ? (
                  <>
                    Create a key at{' '}
                    <a className="text-brand hover:underline" href={preset.keysUrl} target="_blank" rel="noreferrer">
                      {new URL(preset.keysUrl).host}
                    </a>
                    .
                  </>
                ) : undefined
              }
            />
            <Input label="Address" value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} placeholder="https://api.example.com/v1" hint="Change it only for a regional or self-hosted address. It must be a public https address." />
            {preset.note && <p className="text-sm text-ink-3">{preset.note}</p>}
            <p className="text-xs text-ink-3">
              {demo
                ? 'In the demo the key is kept only in this browser and sent only to the service you chose.'
                : 'Gradileo keeps the key encrypted on its server and sends it only to the service you chose. The lessons, skills and questions in your requests go to that service, never your students’ names.'}{' '}
              Saving makes one small test request first, so a key that does not work is never saved.
            </p>
            <div className="flex flex-wrap justify-end gap-2">
              <Button variant="ghost" onClick={() => setEditing(false)} disabled={busy === 'save'}>
                Cancel
              </Button>
              <Button onClick={save} loading={busy === 'save'} disabled={!model.trim() || (!apiKey.trim() && !keepsKey && !preset.keyOptional)}>
                Test and save
              </Button>
            </div>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
