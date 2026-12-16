import { Analytics } from '@vercel/analytics/next'
import { Cormorant_Garamond, Inter, Noto_Sans_Myanmar } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { CursorEffects } from '@/components/wedding/cursor-effects'

const editorial = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-editorial', weight: ['400', '500', '600'], style: ['normal', 'italic'] })
const body = Inter({ subsets: ['latin'], variable: '--font-body' })
const myanmar = Noto_Sans_Myanmar({ subsets: ['myanmar'], variable: '--font-noto-myanmar', weight: ['400', '500', '600'] })

export const metadata: Metadata = {
  title: 'Lwin Moe Htun & Myo MarLar Kyaw | Wedding Celebrations',
  description: 'Join Lwin Moe Htun and Myo MarLar Kyaw for their Yangon wedding ceremony and Mawlamyinekyun wedding ceremony.',
  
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

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#faf7f1',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="my" data-scroll-behavior="smooth" className={`${editorial.variable} ${body.variable} ${myanmar.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <CursorEffects />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
