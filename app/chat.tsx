'use client';

import { ChatCops } from '@chatcops/react';
import { widget } from '@/bot.config';

export function Chat() {
  return (
    <ChatCops
      apiUrl="/api/chat"
      branding={{ name: widget.name, subtitle: widget.subtitle }}
      welcomeMessage={widget.welcomeMessage}
      suggestions={widget.suggestions}
      theme={{ accent: widget.accent }}
    />
  );
}
