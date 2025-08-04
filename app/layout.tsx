import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import Header from '@/components/Header';
import WhatsAppButton from '@/components/WhatsAppButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Uttara Premium Laundry - Free Pickup & Delivery in Uttara, Dhaka',
  description: 'Professional laundry service with free pickup and delivery across all Uttara sectors. Same-day service, premium quality, affordable prices in Dhaka.',
  keywords: 'laundry service Uttara, dry cleaning Dhaka, free pickup delivery, premium laundry Bangladesh',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SmoothScroll />
        <Header />
        <WhatsAppButton />
        {children}
      </body>
    </html>
  );
}