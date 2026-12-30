import type { Metadata } from 'next';
import { Inter, Source_Code_Pro, Source_Serif_4 } from 'next/font/google';
import './globals.css';

const sourceSerif4 = Source_Serif_4({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-source-serif-4',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-source-code-pro',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Home — HopePath',
    template: '%s — HopePath',
  },
  description:
    'HopePath is a calm, trustworthy, and hopeful editorial resource for cancer research education, clinical trial discovery, and patient-first science communication.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif4.variable} ${inter.variable} ${sourceCodePro.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-background text-light-on-background font-body antialiased">
        <div className="min-h-screen flex flex-col">{children}</div>
      </body>
    </html>
  );
}
