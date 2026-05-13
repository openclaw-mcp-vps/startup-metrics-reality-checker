import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Startup Metrics Reality Checker — Validate If Your Metrics Are BS',
  description: 'Analyze your startup metrics against industry benchmarks. Flag vanity metrics and get honest growth assessments. Built for founders, advisors, and investors.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b4ae2947-a3b4-4031-862e-2b8f0f9e6aa4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
