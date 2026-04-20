import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar/Navbar';
import { I18nProvider } from '@/i18n/I18nProvider';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'Angelo Peghim - Senior Data Analyst',
  description: 'Portfolio de Angelo Peghim, Senior Data Analyst especializado em Analytics, BI e Data Engineering.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body style={{ colorScheme: 'dark' }}>
        <I18nProvider>
          <div className="relative z-10">
            <Navbar />
            <main className="container">{children}</main>
          </div>
        </I18nProvider>
      </body>
    </html>
  );
}
