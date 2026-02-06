import React from "react"
import type { Metadata } from 'next'
import { Oswald, Zen_Kaku_Gothic_New } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const oswald = Oswald({ subsets: ["latin"], variable: '--font-oswald' });
const zenKaku = Zen_Kaku_Gothic_New({ 
  weight: ['400', '500', '700', '900'],
  subsets: ["latin"],
  variable: '--font-zen-kaku'
});

export const metadata: Metadata = {
  title: 'BASE LLC | 揚重・荷揚げの専門チーム',
  description: '石膏ボード・LGS・建材の搬入から間配りまで。BASE合同会社は、確かな技術と体力で現場の物流を支えます。',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className={`${oswald.variable} ${zenKaku.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
