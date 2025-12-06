import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Footer from '@/components/layout/Footer';
import ChatWidget from '@/components/ai-chat/ChatWidget';
import BackToTop from '@/components/ui/BackToTop';
import { ThemeProvider } from '@/context/ThemeContext';
import { ThemeScript } from '@/components/ThemeScript';
import { LayoutComponents } from '@/components/LayoutComponents';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Akhilesh Jha - Senior Software Engineer | AI & Fintech Specialist',
  description: 'Experienced full-stack developer specializing in AI agents, fintech solutions, and enterprise applications. 10+ years of expertise in React, Node.js, Java Spring Boot, and AI technologies.',
  keywords: ['Software Engineer', 'AI Development', 'Fintech', 'Full Stack', 'React', 'Node.js', 'Java', 'AI Agents', 'RAG', 'LLM'],
  authors: [{ name: 'Akhilesh Jha' }],
  openGraph: {
    title: 'Akhilesh Jha - Senior Software Engineer',
    description: 'Specialized in AI agents, fintech solutions, and enterprise-grade applications',
    url: 'https://akhileshjha.com',
    siteName: 'Akhilesh Jha Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Akhilesh Jha - Senior Software Engineer',
    description: 'AI & Fintech Specialist with 10+ years of experience',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <LayoutComponents>
            {children}
          </LayoutComponents>
          <Footer />
          <BackToTop />
          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}

