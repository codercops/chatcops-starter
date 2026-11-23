import { AskButton } from './ask-button';

export default function Home() {
  return (
    <main>
      <p className="eyebrow">ChatCops starter</p>
      <h1>Acme builds websites for small businesses.</h1>
      <p>
        This page is a stand-in for your site. The chat in the corner is the part that matters: it answers from{' '}
        <code>bot.config.ts</code>, and when a visitor asks for a quote or a call back, it takes their details and
        sends them to your webhook.
      </p>

      <div className="actions">
        <AskButton question="How much does a website cost?" />
        <AskButton question="Can someone call me back about a new site?" />
      </div>

      <h2>Make it yours</h2>
      <ol>
        <li>
          Change the name, welcome message, prompt and answers in <code>bot.config.ts</code>.
        </li>
        <li>
          Set <code>LEAD_WEBHOOK_URL</code> so leads reach your inbox, CRM or a Zapier hook.
        </li>
        <li>
          Set <code>CHATCOPS_ALLOWED_ORIGINS</code> to your site's address before you go live.
        </li>
        <li>
          Replace this page with your own, or copy <code>app/chat.tsx</code> and the <code>app/api/chat</code> route
          into your existing Next.js app.
        </li>
      </ol>

      <p className="muted">
        Docs: <a href="https://chat.codercops.com">chat.codercops.com</a>. Source:{' '}
        <a href="https://github.com/codercops/chatcops">github.com/codercops/chatcops</a>.
      </p>
    </main>
  );
}
