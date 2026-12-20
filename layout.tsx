import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ULTIMATE AI EXAM MASTER',
  description: 'Không gian ôn tập và luyện thi THPT có trợ lý học tập AI.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
