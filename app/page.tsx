'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  TrendingUp,
  BarChart3,
  Lock,
  CheckCircle,
  Shield,
  Zap,
  LineChart,
  ArrowRight,
  Star,
  ChevronRight,
  Calculator,
  BookOpen,
  Target,
  Users,
  Award,
  Globe,
  ArrowUpRight,
  Command,
  Search,
  TrendingDown,
  Wallet,
  PiggyBank,
  Building2,
} from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

function AnimatedCounter({ end, suffix = '', prefix = '' }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView()

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * end))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, end])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

function WireframeChart({ type }: { type: 'investing' | 'sip' | 'stocks' }) {
  const paths = {
    investing: "M 0 80 C 40 70, 80 90, 120 60 S 160 30, 200 50 S 240 20, 280 35 S 320 15, 360 25 S 400 10, 400 10",
    sip: "M 0 100 Q 50 95, 80 85 T 160 60 T 240 35 T 320 20 T 400 5",
    stocks: "M 0 50 L 40 70 L 80 40 L 120 80 L 160 30 L 200 60 L 240 20 L 280 70 L 320 40 L 360 60 L 400 30"
  }

  const colors = {
    investing: '#10B981',
    sip: '#0F172A',
    stocks: '#F59E0B'
  }

  return (
    <svg viewBox="0 0 400 120" className="w-full h-full opacity-60 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0">
      <defs>
        <pattern id={`grid-${type}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#CBD5E1" strokeWidth="0.5" />
        </pattern>
        <linearGradient id={`gradient-${type}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={colors[type]} stopOpacity="0.3" />
          <stop offset="100%" stopColor={colors[type]} stopOpacity="0" />
        </linearGradient>
      </defs>
      
      <rect width="400" height="120" fill={`url(#grid-${type})`} />
      <line x1="0" y1="100" x2="400" y2="100" stroke="#E2E8F0" strokeWidth="1" />
      <line x1="0" y1="0" x2="0" y2="100" stroke="#E2E8F0" strokeWidth="1" />
      
      <path 
        d={paths[type]}
        fill="none"
        stroke={colors[type]}
        strokeWidth="2"
        strokeDasharray="500"
        strokeDashoffset="500"
        className="transition-all duration-1000"
      />
      <path 
        d={paths[type] + " L 400 120 L 0 120 Z"}
        fill={`url(#gradient-${type})`}
        className="transition-all duration-1000"
      />
      
      <circle cx="400" cy="10" r="4" fill={colors[type]} className="animate-pulse-dot" />
    </svg>
  )
}

function HeroSection() {
  const features = [
    {
      id: 'INVESTING',
      icon: TrendingUp,
      color: 'emerald',
      label: '01 // CORE STRATEGY',
      desc: 'Diversified portfolio management with real-time market analysis. Build wealth through strategic asset allocation.',
      stats: [
        { label: 'Avg Returns', value: '26%', positive: true },
        { label: 'Risk Score', value: 'MED', positive: null }
      ]
    },
    {
      id: 'SIP',
      icon: PiggyBank,
      color: 'midnight',
      label: '02 // SYSTEMATIC',
      desc: 'Systematic Investment Plans that compound your wealth systematically. Small amounts, big results.',
      stats: [
        { label: 'Min Amount', value: '₹500', positive: null },
        { label: 'Auto-Debit', value: 'YES', positive: true }
      ]
    },
    {
      id: 'STOCK MARKET',
      icon: BarChart3,
      color: 'amber',
      label: '03 // MARKETS',
      desc: 'Direct equity investments with expert guidance. Navigate the stock market with confidence.',
      stats: [
        { label: 'Stocks', value: '5000+', positive: null },
        { label: 'Sectors', value: '45', positive: true }
      ]
    }
  ]

  return (
    <section className="min-h-screen flex bg-pure">
      <div className="w-full pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-16 border-b border-border pb-12">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-16 h-px bg-emerald-500" />
              <span className="font-mono text-xs text-muted-foreground tracking-[0.3em] uppercase">
                Assam School of Finance
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-black leading-[0.9] tracking-[tight] text-midnight mb-6">
              Why Do We Need<br />
              <span className="text-emerald-600">Finance?</span>
            </h1>
            <p className="text-lg font-mono text-muted-foreground max-w-2xl leading-relaxed">
              Understanding the fundamentals of financial planning, investment strategies, 
              and market dynamics for informed decision-making.
            </p>
          </div>

          {/* 3-Column Wireframe Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-border high-tension-enter blueprint-hover">
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className={`group relative bg-pure p-8 lg:p-10 flex flex-col min-h-[400px] transition-all duration-500 ${
                  index === 0 ? 'border-t-2 border-t-emerald-500' : ''
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Blueprint Grid Background */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div 
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `
                        linear-gradient(to right, rgba(15, 23, 42, 0.05) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(15, 23, 42, 0.05) 1px, transparent 1px)
                      `,
                      backgroundSize: '20px 20px'
                    }}
                  />
                </div>

                {/* Header */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-[10px] text-muted-foreground tracking-[0.2em] uppercase">
                      {feature.label}
                    </span>
                    <div className={`w-12 h-12 border flex items-center justify-center transition-colors ${
                      feature.color === 'emerald' ? 'border-emerald-500 text-emerald-500' :
                      feature.color === 'midnight' ? 'border-midnight text-midnight' :
                      'border-amber-500 text-amber-500'
                    }`}>
                      <feature.icon size={22} strokeWidth={1.25} />
                    </div>
                  </div>

                  {/* Large Heading */}
                  <h2 className={`text-4xl lg:text-5xl font-display font-black tracking-[tight] mb-4 ${
                    feature.color === 'emerald' ? 'text-emerald-600' :
                    feature.color === 'midnight' ? 'text-midnight' :
                    'text-amber-500'
                  }`}>
                    {feature.id}
                  </h2>
                </div>

                {/* Chart Area */}
                <div className="flex-1 relative my-6">
                  <WireframeChart type={feature.id.toLowerCase() as 'investing' | 'sip' | 'stocks'} />
                </div>

                {/* Footer */}
                <div className="relative z-10 space-y-6">
                  <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    {feature.stats.map((stat, i) => (
                      <div key={i}>
                        <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1">
                          {stat.label}
                        </p>
                        <p className={`font-mono text-lg font-bold ${
                          stat.positive === true ? 'text-emerald-600' :
                          stat.positive === false ? 'text-red-500' :
                          'text-midnight'
                        }`}>
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button 
                    variant="outline" 
                    className={`w-full justify-between group/btn rounded-none font-mono text-xs tracking-widest uppercase ${
                      feature.color === 'emerald' ? 'border-emerald-500 text-emerald-600 hover:bg-emerald-500 hover:text-white' :
                      feature.color === 'midnight' ? 'border-midnight text-midnight hover:bg-midnight hover:text-white' :
                      'border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white'
                    }`}
                  >
                    Explore
                    <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-px bg-border mt-px">
            {[
              { value: '50L+', label: 'Investors Trust' },
              { value: '₹1200Cr+', label: 'Assets Managed' },
              { value: '11+', label: 'Financial Tools' }
            ].map((stat, i) => (
              <div key={i} className="bg-ghost p-6 text-center">
                <p className="text-2xl lg:text-3xl font-display font-bold text-midnight shuffle-number">
                  {stat.value}
                </p>
                <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StatsBanner() {
  const { ref, inView } = useInView()

  return (
    <section ref={ref} className="bg-ghost border-y border-border">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
          {[
            { label: 'Active Investors', value: 5000, suffix: '+', icon: Users },
            { label: 'Assets Managed', value: 12, suffix: 'Cr+', prefix: '₹' },
            { label: 'Avg. Returns', value: 26, suffix: '%' },
            { label: 'Tools Available', value: 15, suffix: '+' },
          ].map((stat, i) => (
            <div key={i} className={`bg-pure p-8 text-center ${inView ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: `${i * 100}ms` }}>
              <h3 className="text-4xl sm:text-5xl font-display font-bold text-midnight">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} prefix={stat.prefix || ''} />
              </h3>
              <p className="text-sm text-muted-foreground mt-3 tracking-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BentoGrid() {
  const { ref, inView } = useInView()

  return (
    <section ref={ref} className="py-24 px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-px bg-border high-tension-enter blueprint-hover">
        {/* Card 1: Slate Gradient - Automated to Accounting */}
        <div className="col-span-1 md:col-span-4 row-span-2 bg-gradient-to-br from-slate-900 to-midnight p-10 flex flex-col justify-between blueprint-hover z-10 text-pure">
          <div className="flex items-center justify-between mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-slate-400">[01] Core Feature</span>
            <div className="w-10 h-10 border border-slate-700 flex items-center justify-center">
              <Zap size={18} strokeWidth={1} className="text-emerald-500" />
            </div>
          </div>
          <div>
            <h3 className="text-4xl font-display font-bold mb-4 tracking-tight">Automated to Accounting</h3>
            <p className="text-slate-400 font-mono text-sm max-w-sm leading-relaxed mb-12">
              Sync thousands of transactions instantly. Precision mapping without human error.
            </p>
            {/* Grayscale transaction volume bar chart - carved stone look */}
            <div className="flex items-end gap-1 h-32 border-b border-slate-800 pb-1">
              {[30, 45, 55, 40, 70, 60, 45, 75, 55, 80, 100, 90].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-slate-700/50 hover:bg-slate-400 transition-colors"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Card 2: White - Customer Growth */}
        <div className="col-span-1 md:col-span-2 bg-pure p-8 border border-border blueprint-hover z-10 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">[02] Metrics</span>
          </div>
          <div className="my-auto">
            <h3 className="text-5xl font-display font-black text-midnight mb-2 tracking-tighter shuffle-number">
              +142<span className="text-emerald-600">%</span>
            </h3>
            <p className="text-sm font-mono text-muted-foreground">Customer Growth YOY</p>
          </div>
        </div>

        {/* Card 3: White - Finance Analytics with Laura Theuxe snippet */}
        <div className="col-span-1 md:col-span-2 bg-pure p-8 border border-border blueprint-hover z-10 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-8">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">[03] People</span>
            <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden grayscale border border-border">
               {/* Laura snippet placeholder */}
               <img src="https://i.pravatar.cc/100?img=47" alt="Laura Theuxe" className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-display font-bold text-midnight tracking-tight">Finance Analytics</h3>
            <p className="text-sm font-mono text-muted-foreground mt-2">&quot;The absolute clarity this provides is unparalleled.&quot;</p>
            <p className="text-xs font-mono font-bold text-midnight mt-4 uppercase tracking-wider">— Laura Theuxe</p>
          </div>
        </div>

        {/* Card 4: Medium, White - To Secure and Compliant */}
        <div className="col-span-1 md:col-span-6 bg-pure p-10 border border-border blueprint-hover z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4 block">[04] Infrastructure</span>
            <h3 className="text-3xl font-display font-bold text-midnight tracking-tight mb-4">To Secure and Compliant.</h3>
            <p className="text-sm font-mono text-muted-foreground leading-relaxed">
              Every packet, every transfer, locked under 256-bit encryption. Immutable audit trails with SEBI & RBI compliance built directly into the fabric of the platform.
            </p>
          </div>
          
          {/* Overlapping grayscale credit card mockup */}
          <div className="relative w-64 h-40 shrink-0">
             <div className="absolute inset-0 bg-slate-900 shadow-2xl skew-y-3 skew-x-3 rounded-md p-5 flex flex-col justify-between grayscale opacity-90 transition-transform hover:skew-y-0 hover:skew-x-0 cursor-pointer duration-500">
               <div className="flex justify-between items-center text-slate-300">
                 <Lock size={16} strokeWidth={1} />
                 <span className="font-mono text-[10px] tracking-widest uppercase">Secured</span>
               </div>
               <div>
                  <div className="w-8 h-6 bg-gradient-to-br from-slate-300 to-slate-500 rounded-sm mb-3 opacity-50"></div>
                  <p className="font-mono text-slate-400 text-sm tracking-widest mb-1">**** **** **** 4092</p>
                  <div className="flex justify-between items-center text-slate-500 font-mono text-[10px]">
                    <span>ASF SYSTEM</span>
                    <span>12/28</span>
                  </div>
               </div>
             </div>
             {/* overlapping background card */}
             <div className="absolute inset-x-2 -bottom-2 top-2 bg-slate-800 shadow-xl skew-y-3 skew-x-3 rounded-md -z-10 grayscale opacity-40"></div>
          </div>
        </div>

      </div>
    </section>
  )
}

function PlatformFeatures() {
  const { ref, inView } = useInView()

  const features = [
    { icon: Calculator, title: 'Smart Calculators', desc: 'Precision tools for SIP, tax, retirement & investment planning', number: '01' },
    { icon: Shield, title: 'Secure Platform', desc: 'Enterprise-grade security protecting your financial data', number: '02' },
    { icon: BookOpen, title: 'Expert Education', desc: 'Comprehensive courses to enhance financial literacy', number: '03' },
    { icon: Globe, title: 'Regional Focus', desc: 'Tailored insights for Assam & Northeast investors', number: '04' },
  ]

  return (
    <section ref={ref} className="py-24 px-8 bg-ghost border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="inline-block text-xs font-mono text-muted-foreground tracking-label mb-4">WHY ASF</span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-midnight">
            Precision Tools
          </h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-xl">
            Intelligent instruments designed for accurate financial planning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
          {features.map((f, i) => (
            <div
              key={i}
              className={`bg-pure p-10 flex items-start gap-6 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="w-12 h-12 border border-midnight flex items-center justify-center shrink-0">
                <f.icon size={22} strokeWidth={1.25} />
              </div>
              <div>
                <span className="bento-label">[{f.number}]</span>
                <h4 className="text-xl font-display font-bold text-midnight mt-2 mb-2">{f.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SocialProof() {
  const logos = ['ASSAM TRADING', 'GLOBAL BUSINESS', 'LOCAL FINANCE', 'REGIONAL MARKET', 'COMMERCE PLUS', 'TRADE HUB', 'INVEST NE', 'ASSAM PAY']

  return (
    <section className="py-16 px-8 bg-pure">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-xs font-mono text-muted-foreground tracking-label mb-10">TRUSTED BY ORGANIZATIONS IN ASSAM</p>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-pure to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-pure to-transparent z-10" />

          <div className="flex overflow-hidden">
            <div className="flex gap-px animate-slide-left">
              {[...logos, ...logos].map((logo, idx) => (
                <div
                  key={idx}
                  className="flex-shrink-0 h-14 px-10 bg-pure border border-border flex items-center text-xs font-mono text-muted-foreground tracking-wider hover:bg-midnight hover:text-pure transition-colors cursor-pointer"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  const { ref, inView } = useInView()

  const plans = [
    {
      name: 'Starter',
      price: '0',
      desc: 'Perfect for beginners exploring investments',
      features: ['₹100k investment limit', 'Basic portfolio tracking', 'Monthly reports', 'Email support'],
      cta: 'Start Free',
    },
    {
      name: 'Professional',
      price: '29',
      desc: 'For serious investors who want an edge',
      features: ['Unlimited investments', 'Advanced analytics', 'Real-time alerts', 'Priority support', 'Tax optimization tools'],
      highlight: true,
      badge: 'POPULAR',
      cta: 'Get Pro',
    },
    {
      name: 'Enterprise',
      price: '79',
      desc: 'Custom solutions for wealth management',
      features: ['Custom strategies', 'Dedicated advisor', 'API access', 'White-label options', 'Multi-account management'],
      cta: 'Contact Sales',
    },
  ]

  return (
    <section ref={ref} className="py-24 px-8 max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <span className="inline-block text-xs font-mono text-muted-foreground tracking-label mb-4">PRICING</span>
        <h2 className="text-4xl sm:text-5xl font-display font-bold text-midnight">
          Transparent Rates
        </h2>
        <p className="text-lg text-muted-foreground mt-4 max-w-xl mx-auto">
          Choose the plan that fits your investment goals. No hidden fees.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
        {plans.map((plan, i) => (
          <div
            key={plan.name}
            className={`bg-pure p-10 flex flex-col ${plan.highlight ? 'border-2 border-midnight' : ''} ${inView ? 'animate-fade-up' : 'opacity-0'}`}
            style={{ animationDelay: `${i * 150}ms` }}
          >
            {plan.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-midnight text-pure text-xs font-mono px-4 py-1">
                {plan.badge}
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-xl font-display font-bold text-midnight mb-2">
                {plan.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                {plan.desc}
              </p>
              <div className="mb-6">
                <span className="text-5xl font-display font-bold text-midnight">
                  ₹{plan.price}
                </span>
                <span className="text-sm text-muted-foreground ml-2">
                  {plan.price !== '0' ? '/month' : ''}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle size={16} strokeWidth={1.25} className="text-emerald-600 shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              className={`w-full py-5 text-base font-medium rounded-none ${
                plan.highlight
                  ? 'bg-midnight text-white hover:bg-midnight/90'
                  : 'btn-solid-secondary'
              }`}
            >
              {plan.cta}
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        ))}
      </div>
    </section>
  )
}

function Testimonials() {
  const { ref, inView } = useInView()
  const testimonials = [
    { name: 'Rajesh Bora', role: 'Business Owner, Guwahati', text: 'ASF helped me understand SIP investing. My portfolio has grown 30% in just one year with their calculators and guides.', rating: 5 },
    { name: 'Priya Sharma', role: 'Teacher, Jorhat', text: 'The tax planning tools saved me ₹15,000 last year. Simple interface, powerful results. Highly recommend!', rating: 5 },
    { name: 'Ankit Das', role: 'Software Engineer', text: 'Best financial education platform for Assamese investors. The retirement calculator gave me clarity on my future goals.', rating: 5 },
  ]

  return (
    <section ref={ref} className="py-24 px-8 bg-ghost border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="inline-block text-xs font-mono text-muted-foreground tracking-label mb-4">TESTIMONIALS</span>
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-midnight">
            User Feedback
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`bg-pure p-8 ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={14} strokeWidth={1.25} className="fill-midnight text-midnight" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <div className="w-10 h-10 bg-midnight flex items-center justify-center text-white font-bold text-sm rounded-none">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-bold text-midnight">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  const { ref, inView } = useInView()

  const faqs = [
    { question: 'How do I get started with automated investing?', answer: 'Sign up for an account, verify your identity, and start with as little as ₹500. Our platform guides you through creating your first SIP investment.' },
    { question: 'Is my money safe and secure?', answer: 'Yes, we use bank-level 256-bit encryption and are RBI-compliant. Your investments are held with SEBI-registered custodians.' },
    { question: 'What are the fees involved?', answer: 'We offer transparent, competitive fees. Basic plan is free, Pro starts at ₹29/month with unlimited investments.' },
    { question: 'Can I withdraw my money anytime?', answer: 'Yes, you can redeem your investments anytime. Redemptions typically process within 1-2 business days.' },
    { question: 'What if I need expert advice?', answer: 'Our Pro and Enterprise plans include access to certified financial advisors and detailed analytics to guide your decisions.' },
  ]

  return (
    <section ref={ref} className="py-24 px-8 max-w-3xl mx-auto">
      <div className="mb-16">
        <span className="inline-block text-xs font-mono text-muted-foreground tracking-label mb-4">FAQ</span>
        <h2 className="text-4xl sm:text-5xl font-display font-bold text-midnight">
          Common Questions
        </h2>
      </div>

      <div className="space-y-px bg-border">
        {faqs.map((faq, idx) => (
          <div
            key={idx}
            className={`bg-pure ${inView ? 'animate-fade-up' : 'opacity-0'}`}
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <Accordion type="single" collapsible>
              <AccordionItem value={`item-${idx}`} className="border-0 px-8">
                <AccordionTrigger className="hover:no-underline py-6">
                  <h3 className="text-left font-medium text-midnight text-sm">{faq.question}</h3>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 leading-relaxed text-sm">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        ))}
      </div>
    </section>
  )
}

function CTASection() {
  const { ref, inView } = useInView()

  return (
    <section ref={ref} className="py-24 px-8">
      <div className={`max-w-5xl mx-auto bg-pure border border-border ${inView ? 'animate-scale-in' : 'opacity-0'}`}>
        <div className="p-16 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-midnight mb-4 leading-tight">
            Build Your Wealth
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10">
            Join thousands of investors in Assam who trust our platform for their financial journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-solid-primary px-10 py-6 text-base rounded-none">
              Start Your Journey
              <ArrowRight size={18} className="ml-2" />
            </Button>
            <Button variant="outline" className="btn-solid-secondary px-10 py-6 text-base rounded-none">
              Talk to an Advisor
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="bg-pure">
      <HeroSection />
      <StatsBanner />
      <BentoGrid />
      <PlatformFeatures />
      <SocialProof />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTASection />
    </div>
  )
}
