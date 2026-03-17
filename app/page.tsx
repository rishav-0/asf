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

function WireframeChart() {
  return (
    <svg viewBox="0 0 400 200" className="w-full h-full">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" strokeWidth="0.5" />
        </pattern>
      </defs>
      
      <rect width="400" height="200" fill="url(#grid)" />
      
      <line x1="40" y1="180" x2="380" y2="180" className="wireframe-stroke-thin" />
      <line x1="40" y1="20" x2="40" y2="180" className="wireframe-stroke-thin" />
      
      <path 
        d="M 40 160 Q 80 155, 100 140 T 160 100 T 220 80 T 280 60 T 340 40 T 380 25"
        className="wireframe-stroke"
        strokeDasharray="600"
        strokeDashoffset="600"
        style={{ animation: 'draw-line 2s ease-out forwards', animationDelay: '0.5s' }}
      />
      
      <circle cx="100" cy="140" r="4" fill="#0F172A" className="animate-pulse-dot" />
      <circle cx="160" cy="100" r="4" fill="#0F172A" className="animate-pulse-dot" style={{ animationDelay: '0.3s' }} />
      <circle cx="220" cy="80" r="4" fill="#0F172A" className="animate-pulse-dot" style={{ animationDelay: '0.6s' }} />
      <circle cx="280" cy="60" r="4" fill="#0F172A" className="animate-pulse-dot" style={{ animationDelay: '0.9s' }} />
      <circle cx="340" cy="40" r="4" fill="#0F172A" className="animate-pulse-dot" style={{ animationDelay: '1.2s' }} />
      
      <line x1="100" y1="180" x2="100" y2="140" className="wireframe-dotted wireframe-stroke-thin" />
      <line x1="220" y1="180" x2="220" y2="80" className="wireframe-dotted wireframe-stroke-thin" />
      <line x1="340" y1="180" x2="340" y2="40" className="wireframe-dotted wireframe-stroke-thin" />
      
      <text x="95" y="195" fontSize="10" fill="#64748B" fontFamily="Geist Mono, monospace">6M</text>
      <text x="215" y="195" fontSize="10" fill="#64748B" fontFamily="Geist Mono, monospace">18M</text>
      <text x="335" y="195" fontSize="10" fill="#64748B" fontFamily="Geist Mono, monospace">30M</text>
      
      <text x="15" y="100" fontSize="10" fill="#64748B" fontFamily="Geist Mono, monospace" transform="rotate(-90, 15, 100)">VALUE</text>
    </svg>
  )
}

function HeroSection() {
  return (
    <section className="min-h-[90vh] flex bg-pure">
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full">
        <div className="flex flex-col justify-center px-8 lg:px-20 py-20 lg:border-r border-border">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-border mb-8 animate-fade-up">
            <span className="text-xs font-mono text-muted-foreground tracking-label">SYSTEM</span>
            <span className="text-xs text-emerald-600 font-mono">ONLINE</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight text-midnight mb-8 animate-fade-up delay-100">
            Wealth<br />
            Creation<br />
            Engine
          </h1>

          <p className="text-lg text-muted-foreground max-w-md leading-relaxed mb-10 animate-fade-up delay-200">
            Precision financial tools for investors in Assam. Build lasting wealth through data-driven planning and expert insights.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up delay-300">
            <Button className="btn-solid-primary px-8 py-5 text-base rounded-none group">
              Start Calculating
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="btn-solid-secondary px-8 py-5 text-base rounded-none">
              Explore Tools
            </Button>
          </div>

          <div className="flex items-center gap-10 pt-10 animate-fade-up delay-400">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[
                  { initial: 'R', color: 'bg-midnight' },
                  { initial: 'P', color: 'bg-emerald-500' },
                  { initial: 'A', color: 'bg-midnight' },
                ].map((p, i) => (
                  <div key={i} className={`w-10 h-10 rounded-none ${p.color} flex items-center justify-center text-white text-xs font-bold border-2 border-pure`}>
                    {p.initial}
                  </div>
                ))}
              </div>
              <span className="text-sm text-muted-foreground font-medium">5,000+ Users</span>
            </div>
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-midnight text-midnight" />
              ))}
              <span className="text-sm text-muted-foreground font-medium ml-1">4.9 Rating</span>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex items-center justify-center bg-ghost p-12">
          <div className="w-full max-w-lg animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <span className="bento-label">FIG. 01</span>
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 bg-midnight" />
                <div className="w-3 h-3 bg-border" />
                <div className="w-3 h-3 bg-border" />
              </div>
            </div>
            <div className="border border-border bg-pure p-8">
              <WireframeChart />
            </div>
            <div className="grid grid-cols-3 gap-px bg-border mt-px">
              <div className="bg-pure p-4 text-center">
                <p className="text-xs font-mono text-muted-foreground mb-1">INVESTED</p>
                <p className="text-xl font-bold text-midnight">₹12,00,000</p>
              </div>
              <div className="bg-pure p-4 text-center">
                <p className="text-xs font-mono text-muted-foreground mb-1">RETURNS</p>
                <p className="text-xl font-bold text-emerald-600">+₹8,45,000</p>
              </div>
              <div className="bg-pure p-4 text-center">
                <p className="text-xs font-mono text-muted-foreground mb-1">GROWTH</p>
                <p className="text-xl font-bold text-midnight">+142%</p>
              </div>
            </div>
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
      <div className="mb-16">
        <span className="inline-block text-xs font-mono text-muted-foreground tracking-label mb-4">CAPABILITIES</span>
        <h2 className="text-4xl sm:text-5xl font-display font-bold text-midnight">
          Financial Infrastructure
        </h2>
      </div>

      <div className="grid grid-cols-6 gap-px bg-border">
        <div className={`col-span-4 row-span-2 bg-pure p-10 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="flex items-center justify-between mb-8">
            <span className="bento-label">[01]</span>
            <div className="w-10 h-10 border border-midnight flex items-center justify-center">
              <Zap size={18} strokeWidth={1.25} />
            </div>
          </div>
          <h3 className="text-2xl font-display font-bold text-midnight mb-4">AI-Powered Analytics</h3>
          <p className="text-muted-foreground max-w-md leading-relaxed mb-8">
            Real-time portfolio analysis with predictive modeling for informed decision-making.
          </p>
          <div className="flex items-end gap-1 h-32">
            {[30, 45, 55, 40, 70, 60, 85, 75, 95, 80, 100, 90].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-midnight"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className={`col-span-2 bg-pure p-8 ${inView ? 'animate-fade-up delay-100' : 'opacity-0'}`}>
          <div className="flex items-center justify-between mb-4">
            <span className="bento-label">[02]</span>
            <div className="w-8 h-8 border border-emerald-500 flex items-center justify-center">
              <TrendingUp size={16} strokeWidth={1.25} className="text-emerald-600" />
            </div>
          </div>
          <h3 className="text-4xl font-display font-bold text-midnight mb-1">
            <AnimatedCounter end={142} prefix="+" suffix="%" />
          </h3>
          <p className="text-sm text-muted-foreground">Year over Year Growth</p>
          <div className="mt-6">
            <div className="h-1 bg-border">
              <div className="h-full w-3/4 bg-emerald-500" />
            </div>
          </div>
        </div>

        <div className={`col-span-2 bg-pure p-8 ${inView ? 'animate-fade-up delay-200' : 'opacity-0'}`}>
          <div className="flex items-center justify-between mb-4">
            <span className="bento-label">[03]</span>
            <div className="w-8 h-8 border border-midnight flex items-center justify-center">
              <BarChart3 size={16} strokeWidth={1.25} />
            </div>
          </div>
          <h3 className="text-xl font-display font-bold text-midnight mb-4">Analytics Suite</h3>
          <ul className="space-y-3">
            {['Portfolio Overview', 'Risk Analysis', 'Tax Insights'].map((item, i) => (
              <li key={i} className="flex items-center justify-between text-sm group cursor-pointer">
                <span className="text-muted-foreground group-hover:text-midnight transition">{item}</span>
                <ChevronRight size={14} className="text-muted-foreground" />
              </li>
            ))}
          </ul>
        </div>

        <div className={`col-span-4 bg-pure p-10 ${inView ? 'animate-fade-up delay-300' : 'opacity-0'}`}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="bento-label">[04]</span>
              <h3 className="text-2xl font-display font-bold text-midnight mt-2">Bank-Grade Security</h3>
              <p className="text-muted-foreground mt-2">256-bit encryption with RBI compliance</p>
            </div>
            <div className="w-12 h-12 border border-midnight flex items-center justify-center">
              <Lock size={20} strokeWidth={1.25} />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-px bg-border">
            <div className="bg-ghost p-4 text-center">
              <p className="text-xs font-mono text-muted-foreground mb-1">256-BIT</p>
              <p className="text-sm font-bold text-midnight">SSL</p>
            </div>
            <div className="bg-ghost p-4 text-center">
              <p className="text-xs font-mono text-muted-foreground mb-1">RBI</p>
              <p className="text-sm font-bold text-midnight">COMPLIANT</p>
            </div>
            <div className="bg-ghost p-4 text-center">
              <p className="text-xs font-mono text-muted-foreground mb-1">SEBI</p>
              <p className="text-sm font-bold text-midnight">REGISTERED</p>
            </div>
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
