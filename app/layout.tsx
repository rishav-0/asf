import React from "react"
import type { Metadata } from 'next'
import { Instrument_Sans, Geist_Mono } from 'next/font/google'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { TickerTape } from '@/components/ticker-tape'

import './globals.css'

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Assam School of Finance - SIP Calculator & Tax Planning Guwahati',
  description: 'Free financial tools and education for Assam investors. SIP calculator, tax planning, investment guides, and market analysis for wealth management.',
  keywords: ['Assam Finance', 'SIP Calculator Guwahati', 'Tax Planning India', 'Investment Calculator', 'Mutual Fund SIP', 'Income Tax Planner', 'Financial Education Assam', 'Lumpsum Calculator'],
  authors: [{ name: 'Assam School of Finance' }],
  creator: 'Assam School of Finance',
  publisher: 'Assam School of Finance',
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  metadataBase: new URL('https://asf.example.com'),
  alternates: {
    canonical: 'https://asf.example.com',
  },
  openGraph: {
    title: 'Assam School of Finance - SIP & Tax Planning Tools',
    description: 'Free financial calculators and investment guides for Assam-based investors. Learn about SIP, tax saving, and wealth building.',
    url: 'https://asf.example.com',
    siteName: 'Assam School of Finance',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: 'https://asf.example.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Assam School of Finance',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Assam School of Finance',
    description: 'Free financial tools for Assam investors - SIP calculator, tax planning, investment guides',
  },
}

import { ThemeProvider } from '@/components/theme-provider'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${instrumentSans.variable} ${geistMono.variable}`}>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <TickerTape />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
