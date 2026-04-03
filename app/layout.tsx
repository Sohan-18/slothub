import './globals.css'
import type { Metadata } from 'next'
import { CustomAuthProvider } from './providers/CustomAuthProvider'

export const metadata: Metadata = {
  title: 'SlotHub - Unified Booking System',
  description: 'Book rooms, labs, meeting slots, equipment, or mentors\' office hours',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <CustomAuthProvider>
          <div className="min-h-screen flex flex-col">
            {children}
          </div>
        </CustomAuthProvider>
      </body>
    </html>
  )
}
