import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Kinetic Canvas - AI Video Generation',
  description: 'Generate stunning videos from multiple images using AI-powered batch processing with Pollo AI',
  keywords: ['AI', 'video generation', 'batch processing', 'Pollo AI', 'kinetic canvas'],
  authors: [{ name: 'Alon VFX' }],
  openGraph: {
    title: 'Kinetic Canvas - AI Video Generation',
    description: 'Generate stunning videos from multiple images using AI-powered batch processing',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
          <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">KC</span>
                  </div>
                  <h1 className="text-xl font-bold text-gray-900">Kinetic Canvas</h1>
                </div>
                <nav className="hidden md:flex space-x-8">
                  <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors">
                    Features
                  </a>
                  <a href="#pricing" className="text-gray-600 hover:text-gray-900 transition-colors">
                    Pricing
                  </a>
                  <a href="#docs" className="text-gray-600 hover:text-gray-900 transition-colors">
                    Docs
                  </a>
                </nav>
              </div>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="bg-white border-t border-gray-200 mt-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="text-center text-gray-600">
                <p>&copy; 2024 Kinetic Canvas. Powered by Pollo AI.</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
