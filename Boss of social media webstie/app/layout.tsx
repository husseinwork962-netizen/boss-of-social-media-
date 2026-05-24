import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Boss of Social Media | TikTok & Creator Services',
  description: 'Social media agency specializing in TikTok agency services, creator monetization, account protection, withdrawals, marketing, and content production for brands and creators.',
  keywords: ['social media', 'TikTok agency', 'creator monetization', 'SMM panel', 'video production'],
  authors: [{ name: 'Boss of Social Media' }],
  openGraph: {
    title: 'Boss of Social Media | TikTok & Creator Services',
    description: 'Social media agency for creators, influencers, and brands',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#D4AF37',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
