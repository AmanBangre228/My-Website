// ─────────────────────────────────────────────────────────────────────────────
// Root Layout — wraps every page in the app
//
// Key responsibilities:
//  • Load Google Fonts via next/font/google (self-hosted, no layout shift)
//  • Mount ThemeProvider (data-theme on <html>)
//  • Mount SmoothScrollProvider (Lenis + GSAP ScrollTrigger)
//  • Mount CustomCursor
//  • Mount Navigation and main structure
//  • Set global SEO metadata
// ─────────────────────────────────────────────────────────────────────────────
import type { Metadata, Viewport } from 'next'
import { Syne, Inter } from 'next/font/google'

import { ThemeProvider }      from '@/components/providers/ThemeProvider'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import { PageTransition }      from '@/components/providers/PageTransition'
import { Navigation }          from '@/components/layout/Navigation'
import { Footer }              from '@/components/layout/Footer'
import { CustomCursor }        from '@/components/ui/CustomCursor'

import '@/styles/globals.css'
import '@/styles/themes.css'
import '@/styles/typography.css'

// ── Fonts (self-hosted via next/font — zero network requests at runtime) ──
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display-loaded',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body-loaded',
  display: 'swap',
})

// ── SEO Metadata ─────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: 'Aman Bangre — Engineering the Future',
    template: '%s | Aman Bangre',
  },
  description:
    'I want to build things that make humanity’s future a little better.',
  keywords: [
    'creative studio',
    'digital experience',
    'WebGL',
    'interactive design',
    'Three.js',
    'GSAP',
    'motion design',
    'brand identity',
  ],
  authors: [{ name: 'Aman Bangre' }],
  creator: 'Aman Bangre',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://amanbangre.in',
    siteName: 'Aman Bangre',
    title: 'Aman Bangre — Creative Digital Experiences',
    description:
      'I want to build things that make humanity’s future a little better.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aman Bangre — Creative Digital Experiences',
    description: 'Creative studio building digital worlds.',
    creator: '@voidstudio',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
}

// ── Root Layout Component ─────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // data-theme="lime" is the default — ThemeProvider updates this client-side
    <html lang="en" data-theme="lime" className={`${syne.variable} ${inter.variable}`}>
      {/*
        suppressHydrationWarning: browser extensions (including the Antigravity IDE)
        may inject attributes onto <body> after SSR. This suppresses the resulting
        false-positive hydration warning without affecting any of our code.
        See: https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors
      */}
      <body suppressHydrationWarning>
        {/*
          ThemeProvider: manages data-theme on <html> for color theming
          SmoothScrollProvider: initializes Lenis + GSAP sync
        */}
        <ThemeProvider initialTheme="lime">
          <SmoothScrollProvider>
            {/* Premium custom cursor — hidden on touch devices via CSS */}
            <CustomCursor />

            {/* Fixed navigation bar */}
            <Navigation />

            {/* PageTransition: cinematic color overlay fires on every route change */}
            <PageTransition>
              {/* Page content */}
              <main id="main-content" tabIndex={-1}>
                {children}
              </main>

              {/* Site footer */}
              <Footer />
            </PageTransition>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
