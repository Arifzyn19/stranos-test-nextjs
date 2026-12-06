import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Stranos Test',
  description: 'Next.js test app for Stranos deploy pipeline',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
