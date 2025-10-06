import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Next.js Railway Template',
  description: 'Production-ready Next.js template optimized for Railway deployment',
  keywords: ['Next.js', 'Railway', 'Template', 'TypeScript', 'Screaming Architecture'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Next.js Railway Template',
    description: 'Production-ready Next.js template optimized for Railway deployment',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
