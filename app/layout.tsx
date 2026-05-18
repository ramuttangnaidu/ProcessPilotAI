import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from 'sonner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ProcessPilot AI — Instant SOP Generator',
  description: 'Generate enterprise-grade Standard Operating Procedures instantly with Google Gemini AI. No account required. Free to use.',
  keywords: ['SOP generator', 'AI SOP', 'standard operating procedures', 'process documentation', 'business process'],
  openGraph: {
    title: 'ProcessPilot AI — Instant SOP Generator',
    description: 'Generate professional SOPs in seconds with AI. No login required.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#F8F6F1" />
      </head>
      <body className="antialiased" style={{ background: '#F8F6F1' }}>
        {children}
        <Toaster
          richColors
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'white',
              border: '1px solid #E7E5E0',
              borderRadius: '14px',
              boxShadow: '0 12px 40px rgba(0,0,0,0.10)',
            },
          }}
        />
      </body>
    </html>
  );
}
