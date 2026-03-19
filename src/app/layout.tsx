// app/layout.tsx
import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { MovementProvider } from '@/context/MovementContext'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

// Use Plus Jakarta Sans as a replacement for Cabinet Grotesk
const displayFont = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'The 20,000 Movement | Yildum David Jonah for Bokkos Constituency',
  description: 'Join 20,000 youths to fund a new kind of leadership. No godfathers. No political sponsors. Just the people.',
  openGraph: {
    title: 'The 20,000 Movement | Yildum David Jonah',
    description: 'Join the movement to build sustainable systems across all 20 wards in Bokkos.',
    images: ['/images/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${displayFont.variable}`}>
      <body className={inter.className}>
        <MovementProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </MovementProvider>
      </body>
    </html>
  )
}