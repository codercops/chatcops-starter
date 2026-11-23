# ChatCops starter

A Next.js site with a [ChatCops](https://github.com/codercops/chatcops) AI chat widget. The bot answers visitors' questions from what you put in `bot.config.ts`, and when someone asks for a quote or a call back, it takes their name, email and what they need and sends it to your webhook.

It works with Claude, OpenAI or Gemini. Deploy it as it is, or copy the two chat files into the Next.js app you already have.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fcodercops%2Fchatcops-starter&env=CHATCOPS_API_KEY,CHATCOPS_SESSION_SECRET&envDescription=An%20API%20key%20for%20Claude%20%28set%20CHATCOPS_PROVIDER%20for%20OpenAI%20or%20Gemini%29%20and%20a%20session%20secret%20of%20at%20least%2032%20bytes,%20from%20openssl%20rand%20-base64%2032&envLink=https%3A%2F%2Fgithub.com%2Fcodercops%2Fchatcops-starter%23environment-variables&project-name=chatcops-starter&repository-name=chatcops-starter)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/codercops/chatcops-starter)

Or click **Use this template** at the top of this page to get your own copy on GitHub.

Both deploy buttons ask for two values: an API key, and a session secret, which you can make with `openssl rand -base64 32`.

## What's in it

| File | What it does |
|---|---|
| `bot.config.ts` | The bot's name, welcome message, suggestions, color, system prompt and FAQ answers. Start here. |
| `app/chat.tsx` | The widget, from [`@chatcops/react`](https://chat.codercops.com/widget/react/) |
| `app/api/chat/[[...path]]/route.ts` | The chat server, from [`@chatcops/server`](https://chat.codercops.com/server/fetch-runtimes/). One route answers both `/api/chat` and `/api/chat/session`. |
| `app/ask-button.tsx` | A button that asks the bot a question, using `useChatCops()` |
| `app/page.tsx` | A placeholder page. Replace it with your site. |

## Run it locally

```bash
npm install
cp .env.example .env.local
```

Fill in `CHATCOPS_API_KEY` and `CHATCOPS_SESSION_SECRET` in `.env.local`, then:

```bash
npm run dev
```

Open http://localhost:3000 and click the chat button in the corner.

## Environment variables

| Name | Required | What it's for |
|---|---|---|
| `CHATCOPS_API_KEY` | Yes | An API key for the provider. |
| `CHATCOPS_SESSION_SECRET` | Yes | Signs the session tokens the widget gets before it chats. At least 32 bytes: `openssl rand -base64 32`. |
| `CHATCOPS_PROVIDER` | No | `claude` (the default), `openai` or `gemini`. |
| `CHATCOPS_MODEL` | No | A model id. Each provider has a default. |
| `CHATCOPS_ALLOWED_ORIGINS` | No | The sites allowed to use the chat, comma separated, such as `https://acme.com,https://www.acme.com`. Empty allows any site. |
| `CHATCOPS_DAILY_TOKEN_LIMIT` | No | Tokens per UTC day across all chats, so a busy day can't run up your bill. The default is 2,000,000. |
| `LEAD_WEBHOOK_URL` | No | Where leads go, as a JSON `POST`: Zapier, Make, a Slack workflow or your CRM. Without it, a lead only shows up in the server log. |

## Before you go live

- Set `LEAD_WEBHOOK_URL`, or the leads the bot collects go nowhere.
- Set `CHATCOPS_ALLOWED_ORIGINS` to your site's address, so other sites can't put your bot on their pages.
- Conversations and limits live in memory, so on Vercel or Netlify each server instance keeps its own. Add a store when you need them shared: Upstash Redis works on both. See [storage](https://chat.codercops.com/server/storage/).
- To answer from your site's pages with links to them, rather than only the FAQ in `bot.config.ts`, follow [Index your site](https://chat.codercops.com/getting-started/index-your-site/).
- Check the answers before you launch with [`chatcops test`](https://chat.codercops.com/getting-started/test-before-launch/).

## Add it to an existing Next.js app

```bash
npm install @chatcops/react @chatcops/widget @chatcops/server @chatcops/core
```

Copy `bot.config.ts`, `app/chat.tsx` and the `app/api/chat` folder into your app, render `<Chat />` in your root layout, and set the environment variables above.

## License

MIT
