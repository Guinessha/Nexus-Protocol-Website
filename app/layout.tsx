import type {Metadata} from 'next';
import { Space_Mono, DM_Sans } from 'next/font/google';
import './globals.css';

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
});

export const metadata: Metadata = {
  title: 'NΞXUS Protocol | Liquidity Without Limits',
  description: 'NΞXUS aggregates cross-chain liquidity across 12+ protocols — maximizing yield, minimizing slippage, trustlessly.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${spaceMono.variable} ${dmSans.variable} scroll-smooth`}>
      <body className="bg-nexus-bg text-nexus-white antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
