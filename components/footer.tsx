'use client'

import React from "react"
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Youtube, ArrowRight, Send } from 'lucide-react'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
      setTimeout(() => {
        setEmail('')
        setSubscribed(false)
      }, 3000)
    }
  }

  return (
    <footer className="bg-pure border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-12 mb-12 border-b border-border">
          <div>
            <h3 className="text-xl font-display font-bold text-midnight mb-1">Stay ahead of the market</h3>
            <p className="text-sm text-muted-foreground">Get weekly financial tips and investment insights.</p>
          </div>
          <form onSubmit={handleSubscribe} className="flex gap-0 w-full md:w-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-solid rounded-none w-full md:w-72"
              required
            />
            <Button
              type="submit"
              className="bg-midnight text-white hover:bg-midnight/90 rounded-none px-6 font-medium text-sm"
            >
              {subscribed ? '✓' : <Send size={14} />}
            </Button>
          </form>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 border border-midnight flex items-center justify-center">
                <span className="text-sm font-bold text-midnight">A</span>
              </div>
              <span className="text-sm font-display font-bold text-midnight tracking-tight">
                ASF
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Empowering Assamese investors with free financial education, calculators, and tools for wealth building.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">Financial Tools</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'SIP Calculator', href: '/calculators/sip' },
                { label: 'Lumpsum Calculator', href: '/calculators/lumpsum' },
                { label: 'Income Tax Planner', href: '/calculators/income-tax' },
                { label: 'GST Calculator', href: '/calculators/gst' },
                { label: 'Retirement Planning', href: '/calculators/retirement' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-muted-foreground hover:text-midnight transition-colors flex items-center gap-1 group">
                    <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">Resources</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Blog & News', href: '/blog' },
                { label: 'PDF Guides', href: '/resources/guides' },
                { label: 'Finance Glossary', href: '/resources/glossary' },
                { label: 'Video Tutorials', href: '/resources/videos' },
                { label: 'Market News', href: '/resources/news' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-muted-foreground hover:text-midnight transition-colors flex items-center gap-1 group">
                    <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'About Us', href: '#' },
                { label: 'Courses', href: '/courses' },
                { label: 'Careers', href: '#' },
                { label: 'Contact', href: '#' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-muted-foreground hover:text-midnight transition-colors flex items-center gap-1 group">
                    <ArrowRight size={12} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-muted-foreground uppercase tracking-widest mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin size={14} />
                <span>Guwahati, Assam</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} />
                <span>+91 XXXX XXXX XX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} />
                <span>info@asf.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-ghost border border-border p-5 mb-8">
          <p className="text-xs font-mono text-muted-foreground mb-2">
            SEBI COMPLIANCE & DISCLAIMER
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Assam School of Finance is not a SEBI-registered investment advisor. All calculators and content are educational tools and should not be considered as investment advice. Please consult a qualified financial advisor before making any investment decisions. Past performance is not indicative of future results.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © 2024 Assam School of Finance. All rights reserved.
          </p>

          <div className="flex items-center gap-0">
            {[
              { icon: Facebook, href: '#' },
              { icon: Twitter, href: '#' },
              { icon: Linkedin, href: '#' },
              { icon: Youtube, href: '#' },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:bg-midnight hover:text-white transition-all"
              >
                <social.icon size={16} strokeWidth={1.25} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-midnight text-white py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/50">
            © 2024 ASSAM SCHOOL OF FINANCE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-white/50 hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#" className="text-xs text-white/50 hover:text-white transition-colors">TERMS OF SERVICE</a>
            <a href="#" className="text-xs text-white/50 hover:text-white transition-colors">DISCLAIMER</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
