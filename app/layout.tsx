import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900']
})

export const metadata: Metadata = {
  title: 'AmiCall - Offline Attendance App for AUMP Faculty',
  description: 'Download AmiCall - The revolutionary offline-first attendance app designed exclusively for AUMP faculty members.',
  icons: {
    icon: '/amity_logo.png',
    shortcut: '/amity_logo.png',
    apple: '/amity_logo.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-black overflow-hidden`}>
        {children}
      </body>
    </html>
  )
}
