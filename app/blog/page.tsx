'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Search, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const blogPosts = [
  {
    id: 1,
    title: 'How to Start Your Investment Journey in Assam',
    excerpt: 'A comprehensive guide for Assamese investors to begin their wealth-building journey with confidence and clarity.',
    category: ['StockMarket', 'Investment'],
    author: 'Ravi Kumar',
    date: '2024-02-01',
    readTime: '8 min read',
    featured: true,
    image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=400&fit=crop',
  },
  {
    id: 2,
    title: 'Tax Saving Strategies for Assam-Based Professionals',
    excerpt: 'Discover effective tax-saving methods tailored for professionals in Assam to maximize your returns.',
    category: ['TaxSaving', 'Finance'],
    author: 'Priya Sharma',
    date: '2024-01-28',
    readTime: '6 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1554224311-beee415c201f?w=800&h=400&fit=crop'
  },
  {
    id: 3,
    title: 'Assam\'s Growing Economy: Investment Opportunities',
    excerpt: 'Explore the emerging sectors and investment opportunities in Assam\'s rapidly growing economy.',
    category: ['AssamEconomy', 'Investment'],
    author: 'Amit Singh',
    date: '2024-01-25',
    readTime: '10 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1516534775068-bb57ce32cb20?w=800&h=400&fit=crop'
  },
  {
    id: 4,
    title: 'Mutual Funds 101: A Beginner\'s Guide',
    excerpt: 'Everything you need to know about mutual funds to make informed investment decisions.',
    category: ['StockMarket', 'Education'],
    author: 'Neha Patel',
    date: '2024-01-22',
    readTime: '7 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=400&fit=crop'
  },
  {
    id: 5,
    title: 'Retirement Planning: Building Your Secure Future',
    excerpt: 'Strategic approaches to retirement planning that align with your financial goals and lifestyle.',
    category: ['Retirement', 'Finance'],
    author: 'Rajesh Gupta',
    date: '2024-01-20',
    readTime: '9 min read',
    featured: false,
    image: 'https://images.unsplash.com/photo-1563986768060-7cf3f826b786?w=800&h=400&fit=crop'
  }
]

const categories = ['StockMarket', 'TaxSaving', 'AssamEconomy', 'Investment', 'Retirement', 'Education', 'Finance']

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [email, setEmail] = useState('')

  const featuredPost = blogPosts.find(post => post.featured)
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = !selectedCategory || post.category.includes(selectedCategory)
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch && !post.featured
  })

  const handleNewsletterSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      alert(`Welcome! You'll receive weekly updates at ${email}`)
      setEmail('')
    }
  }

  return (
    <div className="min-h-screen bg-pure">
      <header className="pt-32 pb-12 px-8 max-w-7xl mx-auto">
        <div className="space-y-4">
          <span className="inline-block text-xs font-mono text-muted-foreground tracking-label mb-4">INSIGHTS</span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-midnight">Financial Insights</h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Stay informed with our latest articles on investing, tax strategies, and financial wellness.
          </p>
        </div>
      </header>

      <div className="px-8 max-w-7xl mx-auto mb-12">
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-solid w-full pl-12 pr-4 py-3.5"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-px bg-border">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-5 py-2.5 text-sm font-medium transition ${
              selectedCategory === null
                ? 'bg-midnight text-white'
                : 'bg-pure text-muted-foreground hover:bg-ghost'
            }`}
          >
            All Articles
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
              className={`px-5 py-2.5 text-sm font-medium transition ${
                selectedCategory === cat
                  ? 'bg-midnight text-white'
                  : 'bg-pure text-muted-foreground hover:bg-ghost'
              }`}
            >
              #{cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-px bg-border mb-16">
        <div className="lg:col-span-2 space-y-px bg-border">
          {featuredPost && (
            <Card className="bg-pure border-0 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <img
                  src={featuredPost.image || "/placeholder.svg"}
                  alt={featuredPost.title}
                  className="w-full h-64 md:h-full object-cover"
                />
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {featuredPost.category.map(cat => (
                        <span key={cat} className="text-xs font-mono text-emerald-600 border border-emerald-500 px-2 py-1">
                          {cat}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-2xl font-display font-bold text-midnight mb-3">{featuredPost.title}</h2>
                    <p className="text-muted-foreground text-sm">{featuredPost.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="text-sm text-muted-foreground">
                      <p className="font-medium text-midnight">{featuredPost.author}</p>
                      <p>{new Date(featuredPost.date).toLocaleDateString()} • {featuredPost.readTime}</p>
                    </div>
                    <Button className="bg-midnight text-white hover:bg-midnight/90 rounded-none">
                      Read More
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          )}

          <div className="space-y-px bg-border">
            {filteredPosts.length > 0 ? (
              filteredPosts.map(post => (
                <Card key={post.id} className="bg-pure border-0 p-0">
                  <div className="flex gap-6 p-6">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="w-40 h-28 object-cover"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {post.category.map(cat => (
                            <span key={cat} className="text-xs font-mono text-muted-foreground">#{cat}</span>
                          ))}
                        </div>
                        <h3 className="text-lg font-display font-bold text-midnight mb-2">{post.title}</h3>
                        <p className="text-muted-foreground text-sm line-clamp-2">{post.excerpt}</p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <div className="text-xs text-muted-foreground">
                          <p className="font-medium text-midnight">{post.author}</p>
                          <p>{new Date(post.date).toLocaleDateString()} • {post.readTime}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="bg-pure p-12 text-center">
                <p className="text-muted-foreground">No articles found matching your search.</p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-px bg-border">
          <Card className="bg-midnight border-0 p-8 text-white">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-display font-bold">Weekly Newsletter</h3>
                <p className="text-sm text-white/50 mt-1">Join 5,000+ Assamese Investors</p>
              </div>
              <form onSubmit={handleNewsletterSubscribe} className="space-y-3">
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-solid rounded-none w-full bg-white/5 border-white/10 text-white placeholder:text-white/30"
                  required
                />
                <Button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-none"
                >
                  Subscribe
                </Button>
              </form>
              <p className="text-xs text-white/30 text-center">
                We respect your privacy.
              </p>
            </div>
          </Card>

          <Card className="bg-pure border-0 p-6">
            <h3 className="font-display text-lg text-midnight mb-4">Popular Topics</h3>
            <div className="space-y-px bg-border">
              {[
                { name: 'Stock Market Tips', count: 12 },
                { name: 'Tax Planning', count: 8 },
                { name: 'Investment Returns', count: 15 },
                { name: 'Retirement Planning', count: 7 },
              ].map((topic, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-pure hover:bg-ghost transition cursor-pointer group">
                  <span className="text-sm font-medium text-midnight group-hover:text-emerald-600 transition">{topic.name}</span>
                  <span className="text-xs font-mono text-muted-foreground bg-ghost px-2 py-1">{topic.count}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
