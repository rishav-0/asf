'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronDown, Menu, X, Command, Search, ArrowRight } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const calculatorCategories = {
    Investment: [
      { name: 'SIP Calculator', link: '/calculators/sip', icon: '📊' },
      { name: 'Lumpsum Calculator', link: '/calculators/lumpsum', icon: '💰' },
      { name: 'Investment Return', link: '/calculators/return', icon: '📈' }
    ],
    Tax: [
      { name: 'Income Tax Calculator', link: '/calculators/income-tax', icon: '🧾' },
      { name: 'GST Calculator', link: '/calculators/gst', icon: '🏷️' },
      { name: 'Tax Saver Tools', link: '/calculators/tax-saver', icon: '💵' }
    ],
    Retirement: [
      { name: 'Retirement Planning', link: '/calculators/retirement', icon: '🏖️' },
      { name: 'Pension Calculator', link: '/calculators/pension', icon: '🏦' },
      { name: 'Age-wise Savings', link: '/calculators/savings', icon: '📅' }
    ]
  }

  const resources = [
    { name: 'Market News', icon: '📰', link: '/resources/news', desc: 'Latest market updates' },
    { name: 'PDF Guides', icon: '📚', link: '/resources/guides', desc: 'Downloadable resources' },
    { name: 'Video Tutorials', icon: '🎬', link: '/resources/videos', desc: 'Learn at your pace' },
    { name: 'Glossary', icon: '📖', link: '/resources/glossary', desc: 'Finance terminology' }
  ]

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-pure/80 backdrop-blur-3xl border-b border-border'
          : 'bg-pure'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 border border-midnight flex items-center justify-center">
              <span className="text-sm font-bold text-midnight">A</span>
            </div>
            <span className="text-sm font-display font-bold text-midnight tracking-tight">
              ASF
            </span>
          </a>

          <div className="hidden md:flex items-center gap-4">
            <a href="/" className="cmd-hover text-sm font-medium text-muted-foreground hover:text-midnight transition-colors uppercase tracking-widest pl-6">
              Home
            </a>

            <div className="relative group">
              <button className="cmd-hover text-sm font-medium text-muted-foreground hover:text-midnight transition-colors flex items-center gap-1 uppercase tracking-widest pl-6">
                Calculators
                <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-[480px] bg-pure border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-6 translate-y-2 group-hover:translate-y-0">
                <div className="grid grid-cols-3 gap-6">
                  {Object.entries(calculatorCategories).map(([category, items]) => (
                    <div key={category}>
                      <h3 className="font-mono text-xs text-muted-foreground mb-3 uppercase tracking-wider">{category}</h3>
                      <ul className="space-y-1">
                        {items.map((item) => (
                          <li key={item.name}>
                            <a href={item.link} className="flex items-center gap-2 text-sm text-midnight hover:text-emerald-600 transition-colors py-1.5">
                              <span>{item.icon}</span>
                              <span>{item.name}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-border">
                  <a href="/calculators" className="text-sm font-medium text-midnight hover:text-emerald-600 flex items-center gap-1 transition">
                    View all calculators <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>

            <a href="/blog" className="cmd-hover text-sm font-medium text-muted-foreground hover:text-midnight transition-colors uppercase tracking-widest pl-6">
              Blog
            </a>

            <div className="relative group">
              <button className="cmd-hover text-sm font-medium text-muted-foreground hover:text-midnight transition-colors flex items-center gap-1 uppercase tracking-widest pl-6">
                Resources
                <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-72 bg-pure border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-4 translate-y-2 group-hover:translate-y-0">
                <ul className="space-y-1">
                  {resources.map((resource) => (
                    <li key={resource.name}>
                      <a href={resource.link} className="flex items-center gap-3 text-midnight hover:text-emerald-600 transition-all py-2.5 px-3 group/item">
                        <span className="text-base">{resource.icon}</span>
                        <div>
                          <p className="text-sm font-medium">{resource.name}</p>
                          <p className="text-xs text-muted-foreground">{resource.desc}</p>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a href="/courses" className="cmd-hover text-sm font-medium text-muted-foreground hover:text-midnight transition-colors uppercase tracking-widest pl-6">
              Courses
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <button className="command-palette">
              <Search size={14} strokeWidth={1.25} />
            </button>
            <Button className="bg-midnight text-white hover:bg-midnight/90 text-sm font-medium px-5 py-2 rounded-none">
              Sign Up
            </Button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-10 h-10 border border-border flex items-center justify-center text-midnight"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <div className={`md:hidden fixed inset-x-0 top-14 bottom-0 z-50 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
          <div className="absolute inset-0 bg-pure/95 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className={`relative bg-pure border border-border mx-4 mt-2 max-h-[80vh] overflow-y-auto ${isMobileMenuOpen ? 'animate-fade-up' : ''}`}>
            <div className="p-4 space-y-1">
              <a href="/" className="block px-4 py-3 text-midnight hover:bg-ghost font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </a>

              <button
                onClick={() => setOpenDropdown(openDropdown === 'calc' ? null : 'calc')}
                className="w-full px-4 py-3 text-left text-midnight hover:bg-ghost flex items-center justify-between font-medium"
              >
                Calculators
                <ChevronDown size={16} className={`transition-transform duration-300 ${openDropdown === 'calc' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openDropdown === 'calc' ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="bg-ghost p-3 space-y-1">
                  {Object.entries(calculatorCategories).map(([category, items]) => (
                    <div key={category}>
                      <p className="text-xs font-mono text-muted-foreground px-2 py-1 uppercase tracking-wider">{category}</p>
                      {items.map((item) => (
                        <a
                          key={item.name}
                          href={item.link}
                          className="flex items-center gap-2 text-sm text-midnight px-3 py-2"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <span>{item.icon}</span> {item.name}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <a href="/blog" className="block px-4 py-3 text-midnight hover:bg-ghost font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                Blog
              </a>

              <button
                onClick={() => setOpenDropdown(openDropdown === 'res' ? null : 'res')}
                className="w-full px-4 py-3 text-left text-midnight hover:bg-ghost flex items-center justify-between font-medium"
              >
                Resources
                <ChevronDown size={16} className={`transition-transform duration-300 ${openDropdown === 'res' ? 'rotate-180' : ''}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openDropdown === 'res' ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="bg-ghost p-3 space-y-1">
                  {resources.map((resource) => (
                    <a
                      key={resource.name}
                      href={resource.link}
                      className="flex items-center gap-3 text-sm text-midnight px-3 py-2.5"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="text-base">{resource.icon}</span>
                      {resource.name}
                    </a>
                  ))}
                </div>
              </div>

              <a href="/courses" className="block px-4 py-3 text-midnight hover:bg-ghost font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                Courses
              </a>

              <div className="pt-4 border-t border-border">
                <Button className="w-full bg-midnight text-white hover:bg-midnight/90 text-sm font-medium py-5 rounded-none" onClick={() => setIsMobileMenuOpen(false)}>
                  Sign Up
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
