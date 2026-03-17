'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { FileText, Play, BookOpen, Globe, ArrowRight } from 'lucide-react'

export default function ResourcesHub() {
  const categories = [
    {
      type: 'guides',
      title: 'PDF Guides',
      description: 'Comprehensive downloadable guides on investing, tax planning, and financial management.',
      icon: FileText,
      color: 'bg-blue-100 text-blue-600',
      count: '15+ Guides',
    },
    {
      type: 'videos',
      title: 'Video Tutorials',
      description: 'Weekly market analysis, investment tips, and financial education videos.',
      icon: Play,
      color: 'bg-indigo-100 text-indigo-600',
      count: '24 Videos',
    },
    {
      type: 'glossary',
      title: 'Finance Glossary',
      description: 'Finance A-Z: Learn financial terms and concepts in simple Assamese-friendly language.',
      icon: BookOpen,
      color: 'bg-emerald-100 text-emerald-600',
      count: '50+ Terms',
    },
    {
      type: 'news',
      title: 'Market News',
      description: 'Stay updated with latest Assam economic news, market trends, and financial insights.',
      icon: Globe,
      color: 'bg-amber-100 text-amber-600',
      count: '100+ Articles',
    },
  ]

  return (
    <main className="min-h-screen bg-pure pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="mb-16">
          <span className="inline-block text-xs font-mono text-muted-foreground tracking-label mb-4">RESOURCES</span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-midnight mb-4">
            Resource Center
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Your complete hub for financial learning, market insights, and investment tools.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 gap-px bg-border">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Link key={category.type} href={`/resources/${category.type}`} className="block">
                <Card className="h-full bg-pure rounded-none border-0 p-10 hover:bg-ghost transition-colors group">
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-12 h-12 border border-midnight flex items-center justify-center text-midnight">
                      <IconComponent size={22} strokeWidth={1.25} />
                    </div>
                    <ArrowRight size={20} className="text-muted-foreground group-hover:text-midnight group-hover:translate-x-1 transition-all" />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-midnight mb-3">{category.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">{category.description}</p>
                  <div>
                    <span className="text-xs font-mono text-emerald-600 border border-emerald-500 px-3 py-1.5 uppercase tracking-wider">{category.count}</span>
                  </div>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </main>
  )
}
