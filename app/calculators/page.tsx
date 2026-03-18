'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { 
  Calculator, 
  TrendingUp, 
  Lock, 
  ChevronRight, 
  Activity, 
  Terminal,
  PiggyBank,
  Landmark,
  Shield,
  Target,
  BarChart3,
  Percent,
  Wallet,
  Clock,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

type Category = 'Investment' | 'Tax' | 'Retirement'

interface Tool {
  id: string
  name: string
  icon: React.ElementType
  link: string
  description: string
}

const categories: Record<Category, Tool[]> = {
  Investment: [
    { id: 'sip', name: 'SIP Calculator', icon: PiggyBank, link: '/calculators/sip', description: 'Monthly investments' },
    { id: 'lumpsum', name: 'Lumpsum', icon: Wallet, link: '/calculators/lumpsum', description: 'One-time investment' },
    { id: 'return', name: 'Returns Analyzer', icon: TrendingUp, link: '/calculators/return', description: 'Analyze returns' },
  ],
  Tax: [
    { id: 'incometax', name: 'Income Tax 2025-26', icon: Percent, link: '/calculators/income-tax', description: 'New regime' },
    { id: 'gst', name: 'GST Tool', icon: Landmark, link: '/calculators/gst', description: 'GST calculation' },
    { id: 'taxsaver', name: 'Tax Saver 80C', icon: Shield, link: '/calculators/tax-saver', description: '80C deductions' },
  ],
  Retirement: [
    { id: 'planner', name: 'Retirement Planner', icon: Target, link: '/calculators/retirement', description: 'Plan retirement' },
    { id: 'pension', name: 'Pension Estimator', icon: BarChart3, link: '/calculators/pension', description: 'Monthly pension' },
    { id: 'agewise', name: 'Age-wise Strategy', icon: Clock, link: '/calculators/age-savings', description: 'Age-based savings' },
  ],
}

const tools: Tool[] = [
  { id: 'sip', name: 'SIP Calculator', icon: PiggyBank, link: '/calculators/sip', description: 'Monthly investments' },
  { id: 'lumpsum', name: 'Lumpsum', icon: Wallet, link: '/calculators/lumpsum', description: 'One-time investment' },
  { id: 'return', name: 'Returns Analyzer', icon: TrendingUp, link: '/calculators/return', description: 'Analyze returns' },
  { id: 'incometax', name: 'Income Tax 2025-26', icon: Percent, link: '/calculators/income-tax', description: 'New regime' },
  { id: 'gst', name: 'GST Tool', icon: Landmark, link: '/calculators/gst', description: 'GST calculation' },
  { id: 'taxsaver', name: 'Tax Saver 80C', icon: Shield, link: '/calculators/tax-saver', description: '80C deductions' },
  { id: 'planner', name: 'Retirement Planner', icon: Target, link: '/calculators/retirement', description: 'Plan retirement' },
  { id: 'pension', name: 'Pension Estimator', icon: BarChart3, link: '/calculators/pension', description: 'Monthly pension' },
  { id: 'agewise', name: 'Age-wise Strategy', icon: Clock, link: '/calculators/age-savings', description: 'Age-based savings' },
]

function TerminalChart() {
  return (
    <svg viewBox="0 0 400 150" className="w-full h-full">
      <defs>
        <pattern id="grid.terminal" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1E293B" strokeWidth="0.5" />
        </pattern>
        <linearGradient id="gradient.main" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="150" fill="url(#grid.terminal)" />
      <path 
        d="M 0 130 C 50 120, 100 140, 150 100 S 250 50, 300 60 S 350 20, 400 10"
        fill="none"
        stroke="#10B981"
        strokeWidth="2"
        strokeDasharray="600"
        strokeDashoffset="600"
        style={{ animation: 'draw-line 2s ease-out forwards' }}
      />
      <path 
        d="M 0 130 C 50 120, 100 140, 150 100 S 250 50, 300 60 S 350 20, 400 10 L 400 150 L 0 150 Z"
        fill="url(#gradient.main)"
      />
      <circle cx="400" cy="10" r="4" fill="#10B981" className="animate-pulse-dot" />
      
      {/* Y-axis labels */}
      <text x="-5" y="20" fontSize="8" fill="#64748B" textAnchor="end" fontFamily="Geist Mono">100%</text>
      <text x="-5" y="80" fontSize="8" fill="#64748B" textAnchor="end" fontFamily="Geist Mono">50%</text>
      <text x="-5" y="145" fontSize="8" fill="#64748B" textAnchor="end" fontFamily="Geist Mono">0%</text>
      
      {/* X-axis labels */}
      <text x="100" y="160" fontSize="8" fill="#64748B" textAnchor="middle" fontFamily="Geist Mono">1Y</text>
      <text x="200" y="160" fontSize="8" fill="#64748B" textAnchor="middle" fontFamily="Geist Mono">5Y</text>
      <text x="300" y="160" fontSize="8" fill="#64748B" textAnchor="middle" fontFamily="Geist Mono">10Y</text>
      <text x="400" y="160" fontSize="8" fill="#64748B" textAnchor="middle" fontFamily="Geist Mono">15Y</text>
    </svg>
  )
}

export default function MasterCalculatorEngine() {
  const [activeCategory, setActiveCategory] = useState<Category>('Investment')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTools = useMemo(() => {
    if (!searchQuery.trim()) {
      return tools
    }
    const query = searchQuery.toLowerCase()
    return tools.filter(tool => 
      tool.name.toLowerCase().includes(query) || 
      tool.description.toLowerCase().includes(query)
    )
  }, [searchQuery])

  const stats = [
    { label: 'Tools Available', value: '11+', icon: Calculator },
    { label: 'Calculations Done', value: '1M+', icon: Activity },
    { label: 'Accuracy Rate', value: '99.9%', icon: Shield },
  ]

  return (
    <div className="min-h-screen bg-midnight text-pure pt-20 pb-12 selection:bg-emerald-900 selection:text-pure">
      {/* Hero Section */}
      <div className="bg-[#0B1120] border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="flex items-center gap-3 mb-6">
            <Terminal size={18} className="text-emerald-500" />
            <span className="font-mono text-xs text-emerald-500 tracking-widest uppercase">
              Universal Calculator Engine
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white mb-4">
            Financial<br />
            <span className="text-emerald-500">Simulation Suite</span>
          </h1>
          
          <p className="text-lg font-mono text-slate-400 max-w-xl leading-relaxed mb-8">
            A comprehensive suite of {tools.length} precision financial calculators. 
            From SIP investments to retirement planning — all tools in one terminal.
          </p>

          {/* Search */}
          <div className="max-w-md relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <Calculator size={16} />
            </span>
            <input
              type="text"
              placeholder="Search calculators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700 text-white font-mono text-sm pl-12 pr-4 py-3 focus:border-emerald-500 focus:outline-none transition-colors placeholder:text-slate-600"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-px bg-slate-800">
          {/* Sidebar */}
          <div className="lg:col-span-1 bg-[#090E17]">
            <div className="p-6">
              <div className="mb-6">
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block mb-4">
                  Categories
                </span>
                <div className="space-y-1">
                  {(Object.keys(categories) as Category[]).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left font-mono text-xs py-2.5 px-3 transition-colors flex items-center justify-between ${
                        activeCategory === cat 
                          ? 'bg-slate-800 text-emerald-400 border-l-2 border-emerald-500' 
                          : 'text-slate-400 hover:text-pure hover:bg-slate-800/50'
                      }`}
                    >
                      <span>{cat}</span>
                      <span className="text-[10px] text-slate-600">
                        {categories[cat].length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="pt-6 border-t border-slate-800">
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block mb-4">
                  System Stats
                </span>
                <div className="space-y-4">
                  {stats.map((stat, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 border border-slate-700 flex items-center justify-center">
                        <stat.icon size={14} className="text-emerald-500" />
                      </div>
                      <div>
                        <p className="font-mono text-xs text-white">{stat.value}</p>
                        <p className="font-mono text-[10px] text-slate-500">{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Grid */}
          <div className="lg:col-span-3 bg-[#0B1525]">
            <div className="p-6 lg:p-8">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-xs text-slate-400 uppercase tracking-widest">
                    {searchQuery ? `Search: "${searchQuery}"` : activeCategory}
                  </span>
                </div>
                <span className="font-mono text-xs text-slate-500">
                  {filteredTools.length} tools
                </span>
              </div>

              {/* Tool Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {(searchQuery ? filteredTools : categories[activeCategory]).map((tool, index) => (
                  <Link
                    key={tool.id}
                    href={tool.link}
                    className="group block bg-slate-900/50 border border-slate-800 hover:border-emerald-500/50 p-6 transition-all duration-300 blueprint-hover"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 border border-slate-700 flex items-center justify-center group-hover:border-emerald-500 group-hover:bg-emerald-500/10 transition-colors">
                        <tool.icon size={18} className="text-slate-400 group-hover:text-emerald-500 transition-colors" />
                      </div>
                      <ChevronRight size={14} className="text-slate-600 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="font-display font-bold text-white text-lg mb-1 group-hover:text-emerald-400 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                      {tool.description}
                    </p>
                  </Link>
                ))}
              </div>

              {/* Featured Preview */}
              <div className="mt-12 pt-8 border-t border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <span className="font-mono text-[10px] text-emerald-500 uppercase tracking-widest">
                    Featured Projection
                  </span>
                </div>
                
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="border border-slate-800 bg-slate-900/30 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-slate-400">SIP Growth Trajectory</span>
                      <span className="font-mono text-[10px] text-emerald-500">+24.5%</span>
                    </div>
                    <div className="h-40">
                      <TerminalChart />
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-800">
                      <div className="text-center">
                        <p className="font-mono text-lg text-white font-bold">₹5,000</p>
                        <p className="font-mono text-[10px] text-slate-500">Monthly</p>
                      </div>
                      <div className="text-center">
                        <p className="font-mono text-lg text-emerald-500 font-bold">₹12.4L</p>
                        <p className="font-mono text-[10px] text-slate-500">Future Value</p>
                      </div>
                      <div className="text-center">
                        <p className="font-mono text-lg text-white font-bold">15Y</p>
                        <p className="font-mono text-[10px] text-slate-500">Duration</p>
                      </div>
                    </div>
                  </div>

                  <div className="border border-slate-800 bg-slate-900/30 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-slate-400">Quick Calculate</span>
                      <Lock size={12} className="text-slate-600" />
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-[10px] text-slate-500 w-16">Amount</span>
                        <div className="flex-1 h-2 bg-slate-800 relative overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-emerald-500 w-3/4" />
                        </div>
                        <span className="font-mono text-xs text-emerald-500 w-20 text-right">₹ 50,000</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-[10px] text-slate-500 w-16">Rate</span>
                        <div className="flex-1 h-2 bg-slate-800 relative overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-emerald-500 w-1/3" />
                        </div>
                        <span className="font-mono text-xs text-emerald-500 w-20 text-right">12%</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-[10px] text-slate-500 w-16">Years</span>
                        <div className="flex-1 h-2 bg-slate-800 relative overflow-hidden">
                          <div className="absolute inset-y-0 left-0 bg-emerald-500 w-2/3" />
                        </div>
                        <span className="font-mono text-xs text-emerald-500 w-20 text-right">10 Years</span>
                      </div>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-800">
                      <p className="font-mono text-[10px] text-slate-500 mb-2">Estimated Returns</p>
                      <p className="font-mono text-3xl text-emerald-500 font-bold">₹ 5,54,480</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-12 text-center">
                <p className="font-mono text-xs text-slate-500 mb-4">
                  Need a custom financial model?
                </p>
                <Button className="bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-sm rounded-none px-8">
                  Contact for Enterprise Solutions
                  <ArrowRight size={14} className="ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="border-t border-slate-800 bg-[#0F172A] mt-12">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between font-mono text-[10px] text-slate-500">
          <div className="flex items-center gap-4">
            <span>ASF CALCULATOR v2.0</span>
            <span className="w-px h-3 bg-slate-700" />
            <span>Assam School of Finance</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              ALL SYSTEMS OPERATIONAL
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}