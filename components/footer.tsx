'use client'

import React from "react"
import { Facebook, Twitter, Linkedin, Youtube, ArrowRight } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-pure border-t border-border font-mono relative">
      <div className="absolute inset-x-0 -top-px h-px bg-slate-900 w-full" />
      
      <div className="max-w-7xl mx-auto px-8 pt-24 pb-16">
        
        {/* 5 Column Sitemap */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-24">
          
          {/* ABOUT */}
          <div>
            <h4 className="text-xs text-midnight font-bold tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500"></span> About
            </h4>
            <ul className="space-y-4 text-xs tracking-wider uppercase">
              {[
                { label: 'Our Mission', href: '#' },
                { label: 'Leadership', href: '#' },
                { label: 'Careers', href: '#' },
                { label: 'Press & Media', href: '#' },
                { label: 'Contact', href: '#' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-muted-foreground hover:text-midnight transition-colors flex items-center gap-2 cmd-hover pl-6">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CALCULATORS */}
          <div>
            <h4 className="text-xs text-midnight font-bold tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-slate-200"></span> Calculators
            </h4>
            <ul className="space-y-4 text-xs tracking-wider uppercase">
              {[
                { label: 'SIP Engine', href: '/calculators' },
                { label: 'Lumpsum', href: '/calculators' },
                { label: 'Tax Planner', href: '/calculators' },
                { label: 'GST Tool', href: '/calculators' },
                { label: 'Retirement', href: '/calculators' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-muted-foreground hover:text-midnight transition-colors flex items-center gap-2 cmd-hover pl-6">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* BLOGS */}
          <div>
            <h4 className="text-xs text-midnight font-bold tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-slate-200"></span> Blogs
            </h4>
            <ul className="space-y-4 text-xs tracking-wider uppercase">
              {[
                { label: 'Market Updates', href: '/blog' },
                { label: 'Investment Strategies', href: '/blog' },
                { label: 'Tax Optimization', href: '/blog' },
                { label: 'Wealth Management', href: '/blog' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-muted-foreground hover:text-midnight transition-colors flex items-center gap-2 cmd-hover pl-6">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h4 className="text-xs text-midnight font-bold tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-slate-200"></span> Resources
            </h4>
            <ul className="space-y-4 text-xs tracking-wider uppercase">
              {[
                { label: 'Video Library', href: '/resources' },
                { label: 'PDF Guides', href: '/resources' },
                { label: 'Glossary', href: '/resources' },
                { label: 'Case Studies', href: '/resources' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-muted-foreground hover:text-midnight transition-colors flex items-center gap-2 cmd-hover pl-6">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* LEGAL */}
          <div>
            <h4 className="text-xs text-midnight font-bold tracking-widest uppercase mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-slate-200"></span> Legal
            </h4>
            <ul className="space-y-4 text-xs tracking-wider uppercase">
              {[
                { label: 'Terms of Service', href: '#' },
                { label: 'Privacy Policy', href: '#' },
                { label: 'Cookie Settings', href: '#' },
                { label: 'Licensing', href: '#' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-muted-foreground hover:text-midnight transition-colors flex items-center gap-2 cmd-hover pl-6">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      {/* High-Contrast Black Section */}
      <div className="bg-[#050505] text-white pt-16 pb-8 px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
           
           <div className="flex items-center gap-4">
            <div className="w-12 h-12 border border-slate-700 flex items-center justify-center pointer-events-none text-slate-400">
              A
            </div>
            <div className="text-left leading-tight">
              <span className="font-display font-bold text-lg block">ASF INC.</span>
              <span className="font-mono text-[10px] text-slate-500 tracking-widest uppercase">System Initialization // 2024</span>
            </div>
           </div>

           <div className="max-w-3xl">
             <p className="text-sm font-mono leading-relaxed text-slate-400 text-justify mb-4">
               FINAL DISCLAIMER: ASF is a financial technology infrastructure system, designed for analytical modeling and projection of wealth metrics. We are <span className="text-white font-bold">NOT</span> a SEBI-registered advisory firm. 
             </p>
             <p className="text-xs font-mono leading-relaxed text-slate-500 text-justify">
               All intelligence, metrics, and models provided via the core calculators are simulated projections. Markets operate on dynamic volatility variables. Immutable logic suggests consulting a registered human advisory agent before capital deployment. Past performance algorithms do not dictate future geometric growth.
             </p>
           </div>
           
           <div className="w-full flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-slate-800">
              <span className="text-xs font-mono tracking-widest text-slate-600 uppercase">
                © {new Date().getFullYear()} ASF Infrastructure
              </span>
              
              <div className="flex gap-4">
                 {[Facebook, Twitter, Linkedin, Youtube].map((Icon, idx) => (
                   <a key={idx} href="#" className="p-3 border border-slate-800 text-slate-500 hover:text-pure hover:border-slate-500 transition-colors">
                     <Icon size={16} />
                   </a>
                 ))}
              </div>
           </div>

        </div>
      </div>
    </footer>
  )
}
