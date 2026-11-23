'use client';

import { useChatCops } from '@chatcops/react';

export function AskButton({ question }: { question: string }) {
  const chat = useChatCops();
  return (
    <button type="button" className="ask" onClick={() => chat.send(question)}>
      Ask: "{question}"
    </button>
  );
}
