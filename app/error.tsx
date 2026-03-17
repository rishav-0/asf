'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AlertTriangle, RefreshCw, Home, Mail } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Error caught by boundary:', error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center bg-hero-gradient px-4 relative overflow-hidden">
      <div className="absolute top-20 left-[-100px] w-[400px] h-[400px] bg-red-200/15 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-50px] right-[-100px] w-[300px] h-[300px] bg-orange-200/15 rounded-full blur-[100px]" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 text-center max-w-lg">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-red-200/50">
          <AlertTriangle className="text-white" size={36} />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Something Went Wrong</h1>
        <p className="text-gray-500 mb-6 leading-relaxed">
          We encountered an error while processing your request. Please try again or contact support.
        </p>

        <div className="mb-8 glass-card rounded-xl p-4 border-red-100">
          <p className="text-sm text-red-700 font-mono text-left break-words">
            {error.message || 'An unexpected error occurred'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={reset}
            className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white rounded-xl shadow-md shadow-indigo-200/50 btn-glow px-6 py-5 font-semibold"
          >
            <RefreshCw size={16} className="mr-2" />
            Try Again
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50 rounded-xl px-6 py-5 font-semibold"
          >
            <a href="/">
              <Home size={16} className="mr-2" />
              Go to Home
            </a>
          </Button>
        </div>

        <div className="mt-12 glass-card rounded-2xl p-6">
          <h3 className="font-bold text-gray-900 mb-2 text-sm">Need Help?</h3>
          <p className="text-sm text-gray-500">
            If you continue experiencing issues, contact us at{' '}
            <a href="mailto:support@asf.com" className="text-indigo-600 hover:text-indigo-800 font-medium transition-colors">
              support@asf.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
