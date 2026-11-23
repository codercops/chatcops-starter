import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Chat } from './chat';
import './globals.css';

export const metadata: Metadata = {
  title: 'Acme',
  description: 'A ChatCops starter site.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Chat />
      </body>
    </html>
  );
}
