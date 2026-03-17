'use client'

import { useState, useMemo, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { SkeletonGrid } from '@/components/skeleton-loader'
import {
  FileText,
  Play,
  BookOpen,
  Globe,
  Download,
  Search,
  X,
  ChevronLeft,
} from 'lucide-react'

// Mock Data - Easy to replace with Firestore later
const mockResources = {
  guides: [
    {
      id: 1,
      title: 'Beginner\'s Guide to Stock Market Investing',
      description: 'Learn the fundamentals of stock market investing, how to open a demat account, and execute your first trade.',
      pages: 24,
      date: '2024-01-15',
      category: 'Investment',
      type: 'guides',
      icon: '📊',
    },
    {
      id: 2,
      title: 'SIP vs Lumpsum: Which is Right for You?',
      description: 'Comprehensive comparison of Systematic Investment Plans and lumpsum investments with real-world examples.',
      pages: 18,
      date: '2024-02-01',
      category: 'Investment',
      type: 'guides',
      icon: '💰',
    },
    {
      id: 3,
      title: 'Tax Saving Strategies for Salaried Professionals',
      description: 'Detailed guide on tax deductions, Section 80C investments, and maximizing your take-home income.',
      pages: 20,
      date: '2024-01-20',
      category: 'Tax',
      type: 'guides',
      icon: '🏦',
    },
    {
      id: 4,
      title: 'Mutual Funds Explained: A Complete Handbook',
      description: 'Everything about mutual funds - types, expense ratios, fund selection criteria, and portfolio building.',
      pages: 28,
      date: '2024-01-10',
      category: 'Investment',
      type: 'guides',
      icon: '📈',
    },
    {
      id: 5,
      title: 'Retirement Planning for Indians',
      description: 'Strategic planning for a secure retirement including NPS, pension plans, and investment timelines.',
      pages: 32,
      date: '2024-02-05',
      category: 'Retirement',
      type: 'guides',
      icon: '🎯',
    },
    {
      id: 6,
      title: 'Real Estate Investment Guide',
      description: 'Comprehensive guide to real estate investing, property evaluation, and wealth building through property.',
      pages: 26,
      date: '2024-01-25',
      category: 'Investment',
      type: 'guides',
      icon: '🏠',
    },
    {
      id: 7,
      title: 'Insurance Planning Essentials',
      description: 'Life insurance, health insurance, and property insurance - what you need to know.',
      pages: 22,
      date: '2024-02-10',
      category: 'Insurance',
      type: 'guides',
      icon: '🛡️',
    },
    {
      id: 8,
      title: 'Crypto and Digital Assets Guide',
      description: 'Introduction to cryptocurrency, blockchain, and digital asset management for Indian investors.',
      pages: 20,
      date: '2024-01-30',
      category: 'Investment',
      type: 'guides',
      icon: '💻',
    },
    {
      id: 9,
      title: 'Emergency Fund Planning',
      description: 'How to build and maintain an emergency fund for financial security and peace of mind.',
      pages: 16,
      date: '2024-02-08',
      category: 'Planning',
      type: 'guides',
      icon: '💵',
    },
  ],
  videos: [
    {
      id: 1,
      title: 'Weekly Market Analysis - Stock Market Trends',
      description: 'In-depth analysis of this week\'s stock market movements and key trends to watch.',
      duration: '12 min',
      date: '2024-02-10',
      category: 'Market Analysis',
      type: 'videos',
      thumbnail: '📺',
      youtubeId: 'dQw4w9WgXcQ',
    },
    {
      id: 2,
      title: 'How to Start Investing with SIP',
      description: 'Step-by-step guide on how to start your Systematic Investment Plan journey.',
      duration: '8 min',
      date: '2024-02-09',
      category: 'Tutorial',
      type: 'videos',
      thumbnail: '📹',
      youtubeId: 'dQw4w9WgXcQ',
    },
    {
      id: 3,
      title: 'Tax Planning Tips for 2024',
      description: 'Expert tips on tax planning and deductions you shouldn\'t miss this financial year.',
      duration: '15 min',
      date: '2024-02-08',
      category: 'Tax',
      type: 'videos',
      thumbnail: '🎬',
      youtubeId: 'dQw4w9WgXcQ',
    },
    {
      id: 4,
      title: 'Understanding Mutual Fund NAV',
      description: 'Clear explanation of Net Asset Value and how it affects mutual fund investments.',
      duration: '10 min',
      date: '2024-02-07',
      category: 'Education',
      type: 'videos',
      thumbnail: '📊',
      youtubeId: 'dQw4w9WgXcQ',
    },
    {
      id: 5,
      title: 'Real Estate Investment Opportunities in Assam',
      description: 'Exploring real estate investment opportunities in Assam\'s growing markets.',
      duration: '14 min',
      date: '2024-02-06',
      category: 'Real Estate',
      type: 'videos',
      thumbnail: '🏘️',
      youtubeId: 'dQw4w9WgXcQ',
    },
    {
      id: 6,
      title: 'Cryptocurrency: Investment or Speculation?',
      description: 'Detailed discussion on cryptocurrency as an investment asset class.',
      duration: '18 min',
      date: '2024-02-05',
      category: 'Crypto',
      type: 'videos',
      thumbnail: '💰',
      youtubeId: 'dQw4w9WgXcQ',
    },
    {
      id: 7,
      title: 'Retirement Planning Workshop',
      description: 'Comprehensive workshop on planning a secure retirement in India.',
      duration: '22 min',
      date: '2024-02-04',
      category: 'Planning',
      type: 'videos',
      thumbnail: '🎓',
      youtubeId: 'dQw4w9WgXcQ',
    },
    {
      id: 8,
      title: 'Stock Selection Strategies',
      description: 'Learn how to select the right stocks for your investment portfolio.',
      duration: '16 min',
      date: '2024-02-03',
      category: 'Investing',
      type: 'videos',
      thumbnail: '📈',
      youtubeId: 'dQw4w9WgXcQ',
    },
    {
      id: 9,
      title: 'Insurance Planning Mistakes to Avoid',
      description: 'Common insurance planning mistakes and how to avoid them.',
      duration: '11 min',
      date: '2024-02-02',
      category: 'Insurance',
      type: 'videos',
      thumbnail: '🛡️',
      youtubeId: 'dQw4w9WgXcQ',
    },
  ],
  glossary: [
    {
      id: 1,
      term: 'Asset Allocation',
      definition: 'Distribution of investments across different asset classes like stocks, bonds, and cash.',
      category: 'Investment',
      letter: 'A',
    },
    {
      id: 2,
      term: 'Bear Market',
      definition: 'Market condition where prices are falling and investor sentiment is negative.',
      category: 'Market',
      letter: 'B',
    },
    {
      id: 3,
      term: 'Compound Interest',
      definition: 'Interest earned on both principal and accumulated interest over multiple periods.',
      category: 'Finance',
      letter: 'C',
    },
    {
      id: 4,
      term: 'Demat Account',
      definition: 'Dematerialized account used to hold securities in electronic form instead of physical certificates.',
      category: 'Investment',
      letter: 'D',
    },
    {
      id: 5,
      term: 'Equity',
      definition: 'Ownership stake in a company or asset; stocks represent equity in a corporation.',
      category: 'Investment',
      letter: 'E',
    },
    {
      id: 6,
      term: 'Fund Manager',
      definition: 'Professional responsible for investing a mutual fund\'s assets to achieve stated investment goals.',
      category: 'Investment',
      letter: 'F',
    },
    {
      id: 7,
      term: 'Growth Stock',
      definition: 'Stock of a company expected to grow at a rate higher than the average market.',
      category: 'Investment',
      letter: 'G',
    },
    {
      id: 8,
      term: 'Hedge',
      definition: 'Investment strategy to offset potential losses in another investment.',
      category: 'Investment',
      letter: 'H',
    },
    {
      id: 9,
      term: 'Index Fund',
      definition: 'Mutual fund that tracks a market index like Sensex or Nifty.',
      category: 'Investment',
      letter: 'I',
    },
    {
      id: 10,
      term: 'Dividend Yield',
      definition: 'Annual dividend payment divided by the current stock price, expressed as a percentage.',
      category: 'Investment',
      letter: 'D',
    },
    {
      id: 11,
      term: 'Liquidity',
      definition: 'Ease with which an asset can be bought or sold without affecting its price.',
      category: 'Finance',
      letter: 'L',
    },
    {
      id: 12,
      term: 'Mutual Fund',
      definition: 'Investment pool managed by professionals to achieve specific investment objectives.',
      category: 'Investment',
      letter: 'M',
    },
  ],
  news: [
    {
      id: 1,
      title: 'Assam Economy Grows 8.2% - Highest in 5 Years',
      description: 'Assam\'s economy recorded impressive growth of 8.2% in the last fiscal year, driven by agricultural and service sectors.',
      date: '2024-02-10',
      source: 'Assam Economic Tribune',
      category: 'Economy',
      type: 'news',
      region: 'Assam Local',
    },
    {
      id: 2,
      title: 'New Stock Exchange Initiative for NorthEast India',
      description: 'Ministry announces plans to establish a regional stock exchange to boost capital formation in Northeast India.',
      date: '2024-02-09',
      source: 'Financial Express',
      category: 'Stock Market',
      type: 'news',
      region: 'Assam Local',
    },
    {
      id: 3,
      title: 'Tax Filing Deadline Extended to March 31',
      description: 'Income Tax Department extends the deadline for filing tax returns for FY 2023-24.',
      date: '2024-02-08',
      source: 'Times of India',
      category: 'Tax',
      type: 'news',
      region: 'National',
    },
    {
      id: 4,
      title: 'RBI Keeps Interest Rates Unchanged at 6.5%',
      description: 'Reserve Bank of India maintains the repo rate at 6.5% in its latest monetary policy decision.',
      date: '2024-02-07',
      source: 'CNBC-TV18',
      category: 'RBI Policy',
      type: 'news',
      region: 'National',
    },
    {
      id: 5,
      title: 'Agricultural Export Boost for Assam Farmers',
      description: 'Government launches initiative to help Assam farmers export agricultural products internationally.',
      date: '2024-02-06',
      source: 'The Hindu',
      category: 'Agriculture',
      type: 'news',
      region: 'Assam Local',
    },
    {
      id: 6,
      title: 'Stock Market Reaches All-Time High',
      description: 'Sensex and Nifty indices hit all-time highs, driven by strong earnings and positive global outlook.',
      date: '2024-02-05',
      source: 'Economic Times',
      category: 'Stock Market',
      type: 'news',
      region: 'National',
    },
    {
      id: 7,
      title: 'Mutual Fund Investments Cross 20 Lakh Crore Mark',
      description: 'Assets under management in mutual funds reach historic milestone of 20 lakh crore rupees.',
      date: '2024-02-04',
      source: 'Moneycontrol',
      category: 'Mutual Funds',
      type: 'news',
      region: 'National',
    },
    {
      id: 8,
      title: 'Tech Startups Boom in Guwahati',
      description: 'Guwahati emerges as a startup hub with 500+ tech startups creating jobs and innovation.',
      date: '2024-02-03',
      source: 'StartupTimes',
      category: 'Startup',
      type: 'news',
      region: 'Assam Local',
    },
    {
      id: 9,
      title: 'Insurance Coverage Increases Across Northeast',
      description: 'Insurance penetration in Northeast India increases by 15% year-over-year.',
      date: '2024-02-02',
      source: 'Insurance Journal',
      category: 'Insurance',
      type: 'news',
      region: 'Assam Local',
    },
  ],
}

const ITEMS_PER_PAGE = 6

export default function ResourceCenter() {
  const params = useParams()
  const router = useRouter()
  const type = params.type as string
  
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [glossaryFilter, setGlossaryFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)

  // Simulate Firestore loading
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('[v0] Resources loaded from Firestore')
      setIsLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [type])

  // Get resources for current type
  const resources = mockResources[type as keyof typeof mockResources] || []

  // Filter resources
  const filteredResources = useMemo(() => {
    let filtered = resources

    // Search filter
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase()
      filtered = filtered.filter(
        (item) =>
          (item.title?.toLowerCase().includes(searchLower) ||
            item.description?.toLowerCase().includes(searchLower) ||
            item.term?.toLowerCase().includes(searchLower) ||
            item.definition?.toLowerCase().includes(searchLower))
      )
    }

    // Category filter
    if (activeFilter !== 'all' && type !== 'glossary') {
      filtered = filtered.filter((item) => item.category === activeFilter)
    }

    // Glossary letter filter
    if (type === 'glossary' && glossaryFilter !== 'all') {
      filtered = filtered.filter((item) => item.letter === glossaryFilter)
    }

    return filtered
  }, [resources, searchTerm, activeFilter, type, glossaryFilter])

  // Pagination
  const totalPages = Math.ceil(filteredResources.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedResources = filteredResources.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  )

  // Get unique categories
  const categories = [
    ...new Set(resources.filter((r) => r.category).map((r) => r.category)),
  ]

  // Get unique letters for glossary
  const letters = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
    'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  ]

  // Get type display info
  const typeInfo = {
    guides: { title: 'PDF Guides', icon: FileText, color: 'blue' },
    videos: { title: 'Video Tutorials', icon: Play, color: 'indigo' },
    glossary: { title: 'Finance Glossary', icon: BookOpen, color: 'emerald' },
    news: { title: 'Market News', icon: Globe, color: 'amber' },
  }

  const info = typeInfo[type as keyof typeof typeInfo]

  if (!info) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-blue-900">Resource not found</h1>
          <Button onClick={() => router.back()} className="mt-4">
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-50 pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Back Button */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.push('/resources')}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <ChevronLeft size={24} className="text-gray-600" />
          </button>
          <div>
            <h1 className="text-4xl font-bold text-blue-900">{info.title}</h1>
            <p className="text-gray-600 mt-1">
              {filteredResources.length} {type} available
            </p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <Input
            placeholder={`Search ${type}...`}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value)
              setCurrentPage(1)
            }}
            className="pl-12 h-12 rounded-xl border-2 border-gray-200 focus:border-indigo-600"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 transform -translate-y-1/2"
            >
              <X size={20} className="text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>

        {/* Glossary A-Z Filter */}
        {type === 'glossary' && (
          <div className="mb-8">
            <p className="text-sm font-semibold text-gray-600 mb-3">Filter by Letter:</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setGlossaryFilter('all')
                  setCurrentPage(1)
                }}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  glossaryFilter === 'all'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              {letters.map((letter) => (
                <button
                  key={letter}
                  onClick={() => {
                    setGlossaryFilter(letter)
                    setCurrentPage(1)
                  }}
                  className={`px-3 py-2 rounded-lg font-semibold transition ${
                    glossaryFilter === letter
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Category Filter */}
        {type !== 'glossary' && categories.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            <button
              onClick={() => {
                setActiveFilter('all')
                setCurrentPage(1)
              }}
              className={`px-4 py-2 rounded-xl font-semibold transition ${
                activeFilter === 'all'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveFilter(category)
                  setCurrentPage(1)
                }}
                className={`px-4 py-2 rounded-xl font-semibold transition ${
                  activeFilter === category
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <SkeletonGrid count={6} />
        ) : (
          <div>
            {/* Results Count */}
            <p className="text-sm text-gray-600 mb-6">
              Showing {paginatedResources.length} of {filteredResources.length} results
            </p>

            {/* Resources Grid */}
            {paginatedResources.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {paginatedResources.map((resource) => (
                  <Card
                    key={resource.id}
                    className="rounded-2xl hover:shadow-lg transition overflow-hidden flex flex-col"
                  >
                    <div className="p-6 flex-1 flex flex-col">
                      {/* PDF Guides Card */}
                      {type === 'guides' && (
                        <>
                          <div className="flex items-start justify-between mb-3">
                            <span className="text-3xl">{resource.icon}</span>
                            <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                              {resource.category}
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-blue-900 mb-2 line-clamp-2">
                            {resource.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-4 flex-1">
                            {resource.description}
                          </p>
                          <div className="flex items-center justify-between pt-4 border-t">
                            <span className="text-xs text-gray-500">
                              {resource.pages} pages
                            </span>
                            <Button
                              size="sm"
                              className="bg-indigo-600 hover:bg-indigo-700 text-white"
                            >
                              <Download size={16} className="mr-2" />
                              Download
                            </Button>
                          </div>
                        </>
                      )}

                      {/* Video Card */}
                      {type === 'videos' && (
                        <>
                          <div className="relative mb-4 bg-gray-200 rounded-xl h-40 flex items-center justify-center">
                            <div className="text-4xl">{resource.thumbnail}</div>
                            <button className="absolute inset-0 flex items-center justify-center hover:bg-black/20 transition rounded-xl">
                              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                                <Play size={24} className="text-indigo-600 ml-1" />
                              </div>
                            </button>
                          </div>
                          <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full w-fit mb-3">
                            {resource.category}
                          </span>
                          <h3 className="text-lg font-bold text-blue-900 mb-2 line-clamp-2">
                            {resource.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-4 flex-1">
                            {resource.description}
                          </p>
                          <div className="flex items-center justify-between pt-4 border-t">
                            <span className="text-xs text-gray-500">
                              {resource.duration}
                            </span>
                            <Button
                              size="sm"
                              className="bg-indigo-600 hover:bg-indigo-700 text-white"
                            >
                              <Play size={16} className="mr-2" />
                              Watch
                            </Button>
                          </div>
                        </>
                      )}

                      {/* Glossary Card */}
                      {type === 'glossary' && (
                        <>
                          <span className="text-xs font-semibold bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full w-fit mb-3">
                            {resource.category}
                          </span>
                          <h3 className="text-xl font-bold text-blue-900 mb-3">
                            {resource.term}
                          </h3>
                          <p className="text-sm text-gray-600 flex-1">
                            {resource.definition}
                          </p>
                        </>
                      )}

                      {/* News Card */}
                      {type === 'news' && (
                        <>
                          <div className="flex items-start justify-between mb-3">
                            <span className="text-xs font-semibold bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
                              Assam Local
                            </span>
                          </div>
                          <h3 className="text-lg font-bold text-blue-900 mb-2 line-clamp-2">
                            {resource.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-4 flex-1">
                            {resource.description}
                          </p>
                          <div className="flex items-center justify-between pt-4 border-t">
                            <span className="text-xs text-gray-500">
                              {resource.source}
                            </span>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-indigo-600 text-indigo-600 hover:bg-indigo-50 bg-transparent"
                            >
                              Read More
                            </Button>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Date Footer */}
                    <div className="px-6 py-3 bg-gray-50 text-xs text-gray-500">
                      {new Date(resource.date).toLocaleDateString('en-IN', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-600 text-lg mb-4">No results found</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm('')
                    setActiveFilter('all')
                    setCurrentPage(1)
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-3 py-2 rounded-lg font-semibold transition ${
                        currentPage === page
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            )}

            {/* Load More Button as Alternative to Pagination */}
            {totalPages > 1 && currentPage < totalPages && (
              <div className="flex justify-center mt-8">
                <Button
                  onClick={() => setCurrentPage((p) => p + 1)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-8"
                >
                  Load More
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
