import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Space_Grotesk, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/ui/SmoothScrollProvider';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { ChatbotWidget } from '@/components/ui/ChatbotWidget';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: '400',
  style: ['normal', 'italic'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Fluxilin — Product Engineering, AI & Growth Studio for US Startups',
  description:
    'Fluxilin is a dedicated engineering and growth studio partnering with US founders. Custom web & mobile apps, AI automation, CRM systems, Google Ads, and social media.',
  keywords: [
    'Web Development Studio US',
    'Next.js Agency for Startups',
    'AI Automation & CRM Integration',
    'Mobile App Development',
    'Google Ads Management',
  ],
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Fluxilin — Product Engineering, AI & Growth Studio',
    description: 'Senior web, mobile, AI, CRM & paid acquisition — built for US founders.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="bg-base text-main antialiased overflow-x-hidden min-h-screen flex flex-col">
        <ThemeProvider>
          <div className="noise-overlay" aria-hidden="true" />
          <SmoothScrollProvider>
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
            <ChatbotWidget />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
