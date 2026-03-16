import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Corpin',
  description: 'Your AI maturity platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <head>
        <link
          rel='stylesheet'
          href='https://use.typekit.net/pop3bis.css'
        ></link>
      </head>
      <body className='antialiased'>{children}</body>
    </html>
  );
}
