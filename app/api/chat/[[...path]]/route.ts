// The chat endpoint. The optional catch-all answers both `/api/chat` and
// `/api/chat/session`, where the widget gets its session token.

import { FAQKnowledgeSource, LeadCaptureTool, type LeadData } from '@chatcops/core';
import { chatcopsNext } from '@chatcops/server/next';
import { faq, systemPrompt } from '@/bot.config';

export const runtime = 'nodejs';

const PROVIDERS = ['claude', 'openai', 'gemini'] as const;
type Provider = (typeof PROVIDERS)[number];

type Handlers = ReturnType<typeof chatcopsNext>;
let handlers: Handlers | undefined;

// Built on the first request rather than at import, so `next build` works
// before the environment variables are set. Then it's kept: it holds the
// conversation store and the rate limiter.
function getHandlers(): Handlers {
  if (handlers) return handlers;

  const apiKey = process.env.CHATCOPS_API_KEY;
  const sessionSecret = process.env.CHATCOPS_SESSION_SECRET;
  if (!apiKey || !sessionSecret) {
    throw new Error('Set CHATCOPS_API_KEY and CHATCOPS_SESSION_SECRET. See .env.example.');
  }

  const provider = (process.env.CHATCOPS_PROVIDER || 'claude') as Provider;
  if (!PROVIDERS.includes(provider)) {
    throw new Error(`CHATCOPS_PROVIDER must be one of ${PROVIDERS.join(', ')}, not "${provider}".`);
  }

  handlers = chatcopsNext({
    provider: { type: provider, apiKey, model: process.env.CHATCOPS_MODEL || undefined },
    systemPrompt,
    knowledge: [new FAQKnowledgeSource(faq)],
    tools: [new LeadCaptureTool(saveLead)],
    allowedOrigins: listFromEnv(process.env.CHATCOPS_ALLOWED_ORIGINS) ?? ['*'],
    sessionSecrets: [sessionSecret],
    budgets: {
      globalPerDay: { tokens: Number(process.env.CHATCOPS_DAILY_TOKEN_LIMIT) || 2_000_000 },
    },
  });
  return handlers;
}

async function saveLead(lead: LeadData): Promise<void> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    // Without a webhook the lead only reaches the server log, so set one
    // before you go live.
    console.warn('A lead came in, but LEAD_WEBHOOK_URL is not set.');
    if (process.env.NODE_ENV !== 'production') console.info(lead);
    return;
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(10_000),
  });
  // Throwing tells the model the lead wasn't saved, so it doesn't claim it was.
  if (!res.ok) throw new Error(`Lead webhook answered ${res.status}`);
}

function listFromEnv(value: string | undefined): string[] | undefined {
  const items = value
    ?.split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  return items?.length ? items : undefined;
}

function handle(method: keyof Handlers) {
  return async (request: Request): Promise<Response> => {
    let current: Handlers;
    try {
      current = getHandlers();
    } catch (error) {
      console.error(error);
      return Response.json({ error: 'The chat server is not configured yet.' }, { status: 500 });
    }
    return current[method](request);
  };
}

export const POST = handle('POST');
export const OPTIONS = handle('OPTIONS');
