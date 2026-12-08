import type { Metadata } from 'next';
import { Bebas_Neue, DM_Serif_Display, Syne, Space_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
});

const dmSerifDisplay = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-heading',
});

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-body',
});

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  manifest: "/manifest.webmanifest",
  title: 'NeverForgetBaby™ | Caregiver Alert Prototype',
  description: 'NeverForgetBaby™ is preparing a caregiver-alert hardware prototype for testing. Car-seat compatibility, alert timing, and emergency-response integrations are not confirmed.',
  keywords: 'child car safety, hot car deaths, heatstroke prevention, baby car seat alarm, pet car safety',
  openGraph: {
    title: 'NeverForgetBaby™ | Caregiver Alert Prototype',
    description: 'A caregiver-alert concept in development. Prototype testing is being prepared; compatibility and alert timing are not confirmed.',
    type: 'website',
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bebasNeue.variable} ${dmSerifDisplay.variable} ${syne.variable} ${spaceMono.variable}`}>
        {children}
        <Script
          src="https://hiring.se7eninc.com/widget.js"
          data-icon="Baby"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
