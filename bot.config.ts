// Everything about the bot that you'll want to change is in this file.
// The widget reads `widget`, and the chat route reads `systemPrompt` and `faq`.

import type { FAQPair } from '@chatcops/core';

export const widget = {
  name: 'Acme Assistant',
  subtitle: 'Ask about our plans, or leave your details',
  welcomeMessage:
    "Hi, I'm Acme's assistant. Ask me about our plans and pricing, or tell me what you need and I'll pass it to the team.",
  suggestions: ['What do you offer?', 'How much does it cost?', 'Can someone call me back?'],
  accent: '#4f46e5',
};

export const systemPrompt = `You are the assistant on Acme's website. Acme builds websites for small businesses.

Answer from the facts you're given about Acme. If you don't know something, say so and offer to take the visitor's details so the team can follow up.

When a visitor wants a quote, a call or anything the team has to handle, ask for their name, email and a short description of what they need, then save it with the capture_lead tool. Confirm what you saved.

Keep answers short: two or three sentences unless the visitor asks for more.`;

export const faq: FAQPair[] = [
  {
    question: 'What does Acme do?',
    answer: 'Acme designs and builds websites for small businesses, and looks after hosting and updates afterwards.',
  },
  {
    question: 'How much does a website cost?',
    answer: 'A five page site starts at $1,500. Hosting and updates are $49 a month.',
  },
  {
    question: 'How long does a project take?',
    answer: 'Most sites go live three to four weeks after the first call.',
  },
  {
    question: 'Where is Acme based?',
    answer: 'Acme is a remote team and works with clients in any time zone.',
  },
];
