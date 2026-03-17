'use client'

import React from "react"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Mail, Check } from 'lucide-react'

interface NewsletterSignupProps {
  title?: string
  subtitle?: string
  variant?: 'sidebar' | 'inline' | 'full'
}

export function NewsletterSignup({
  title = 'Weekly Newsletter',
  subtitle = 'Join 5,000+ Assamese Investors',
  variant = 'sidebar'
}: NewsletterSignupProps) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email) {
      setError('Please enter your email')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email')
      return
    }

    // Simulate subscription
    setSubscribed(true)
    setEmail('')

    // Reset success message after 5 seconds
    setTimeout(() => setSubscribed(false), 5000)
  }

  if (variant === 'sidebar') {
    return (
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border border-indigo-100">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-blue-900">{title}</h3>
            <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
          </div>

          {subscribed ? (
            <div className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg">
              <Check size={20} className="text-green-600" />
              <div>
                <p className="text-sm font-medium text-green-900">Welcome!</p>
                <p className="text-xs text-green-700">Check your email for confirmation.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-white bg-white/80 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {error && <p className="text-xs text-red-600">{error}</p>}
              <Button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Subscribe
              </Button>
            </form>
          )}

          <p className="text-xs text-gray-500 text-center">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      </Card>
    )
  }

  if (variant === 'inline') {
    return (
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-blue-900">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
        </div>

        {subscribed ? (
          <div className="flex items-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg">
            <Check size={20} className="text-green-600" />
            <p className="text-sm font-medium text-green-900">Successfully subscribed!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {error && <p className="text-xs text-red-600">{error}</p>}
            <Button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              Subscribe Now
            </Button>
          </form>
        )}
      </div>
    )
  }

  return (
    <Card className="p-12 bg-gradient-to-r from-blue-900 to-indigo-700 text-white border-0">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Mail size={32} />
          <div>
            <h3 className="text-2xl font-bold">{title}</h3>
            <p className="text-blue-100 text-sm">{subtitle}</p>
          </div>
        </div>

        {subscribed ? (
          <div className="flex items-center gap-2 p-4 bg-white/20 border border-white/30 rounded-lg">
            <Check size={20} className="text-white" />
            <p className="text-sm font-medium">Check your email for exclusive content!</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <Button type="submit" className="bg-white text-indigo-600 hover:bg-gray-100 font-semibold px-8">
              Subscribe
            </Button>
          </form>
        )}

        {error && <p className="text-xs text-yellow-200">{error}</p>}
        <p className="text-xs text-blue-100">
          Join thousands of investors. No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </Card>
  )
}
