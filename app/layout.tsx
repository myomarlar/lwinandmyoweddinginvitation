import { Analytics } from '@vercel/analytics/next'
import { MotionConfig } from 'framer-motion'
import { Cormorant_Garamond, Inter, Noto_Sans_Myanmar } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { CursorEffects } from '@/components/wedding/cursor-effects'

const editorial = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-editorial', weight: ['400', '500', '600'], style: ['normal', 'italic'] })
const body = Inter({ subsets: ['latin'], variable: '--font-body' })
const myanmar = Noto_Sans_Myanmar({ subsets: ['myanmar'], variable: '--font-noto-myanmar', weight: ['400', '500', '600'] })

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL

export const metadata: Metadata = {
  metadataBase: new URL(productionHost ? `https://${productionHost}` : 'http://localhost:3000'),
  title: 'Lwin Moe Htun & Myo MarLar | Wedding Celebrations',
  description: 'Join Lwin Moe Htun and Myo MarLar for their Yangon wedding ceremony and Mawlamyinegyun reception.',
  applicationName: 'Lwin Moe Htun & Myo MarLar Wedding',
  keywords: ['Lwin Moe Htun', 'Myo MarLar', 'Yangon wedding', 'Mawlamyinegyun wedding', 'Myanmar wedding'],
  authors: [{ name: 'Lwin Moe Htun & Myo MarLar' }],
  creator: 'Lwin Moe Htun & Myo MarLar',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['my_MM'],
    siteName: 'Lwin Moe Htun & Myo MarLar',
    title: 'Lwin Moe Htun & Myo MarLar | Wedding Celebrations',
    description: 'Join us to celebrate our Yangon wedding ceremony and Mawlamyinegyun reception.',
    url: '/',
    images: [{ url: '/wedding-hero.png', width: 1200, height: 1800, alt: 'Lwin Moe Htun and Myo MarLar celebrating together' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lwin Moe Htun & Myo MarLar | Wedding Celebrations',
    description: 'Join us to celebrate our Yangon wedding ceremony and Mawlamyinegyun reception.',
    images: ['/wedding-hero.png'],
  },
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
        <MotionConfig reducedMotion="never">
          {children}
          <CursorEffects />
        </MotionConfig>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
