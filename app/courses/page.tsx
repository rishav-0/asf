'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Search, BookOpen, Video, FileText, Clock, Users, Star, 
  ChevronRight, Play, Award, TrendingUp,
  Shield, Calculator, BarChart
} from 'lucide-react'

const categories = [
  { id: 'all', name: 'All Courses', icon: BookOpen },
  { id: 'investment', name: 'Investment', icon: TrendingUp },
  { id: 'tax', name: 'Tax Planning', icon: Calculator },
  { id: 'retirement', name: 'Retirement', icon: Shield },
  { id: 'stock', name: 'Stock Market', icon: BarChart },
  { id: 'beginner', name: 'Beginner', icon: Award },
]

const courses = [
  {
    id: 1,
    title: 'Complete Investment Planning Masterclass',
    description: 'Learn how to build a robust investment portfolio from scratch.',
    category: 'investment',
    level: 'Beginner',
    duration: '8 weeks',
    students: 1250,
    rating: 4.8,
    price: 4999,
    originalPrice: 9999,
    popular: true,
  },
  {
    id: 2,
    title: 'Income Tax Planning & Filing Guide',
    description: 'Master income tax planning strategies and save money legally.',
    category: 'tax',
    level: 'Intermediate',
    duration: '4 weeks',
    students: 2100,
    rating: 4.9,
    price: 2999,
    originalPrice: 5999,
    popular: true,
  },
  {
    id: 3,
    title: 'Stock Market Trading Fundamentals',
    description: 'Start your trading journey with technical analysis and strategies.',
    category: 'stock',
    level: 'Beginner',
    duration: '6 weeks',
    students: 3500,
    rating: 4.7,
    price: 3999,
    originalPrice: 7999,
    popular: false,
  },
  {
    id: 4,
    title: 'Retirement Planning & Pension Optimization',
    description: 'Plan your retirement with smart strategies and schemes.',
    category: 'retirement',
    level: 'Intermediate',
    duration: '5 weeks',
    students: 890,
    rating: 4.8,
    price: 3499,
    originalPrice: 6999,
    popular: false,
  },
  {
    id: 5,
    title: 'Financial Freedom for Beginners',
    description: 'Complete guide to personal finance and wealth building.',
    category: 'beginner',
    level: 'Beginner',
    duration: '3 weeks',
    students: 5200,
    rating: 4.9,
    price: 1999,
    originalPrice: 3999,
    popular: true,
  },
  {
    id: 6,
    title: 'Advanced Technical Analysis',
    description: 'Master advanced chart patterns and trading psychology.',
    category: 'stock',
    level: 'Advanced',
    duration: '10 weeks',
    students: 750,
    rating: 4.6,
    price: 7999,
    originalPrice: 15999,
    popular: false,
  },
]

function getCategoryIcon(category: string) {
  switch (category) {
    case 'investment': return TrendingUp
    case 'tax': return Calculator
    case 'retirement': return Shield
    case 'stock': return BarChart
    case 'beginner': return Award
    default: return BookOpen
  }
}

function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-8 overflow-hidden bg-pure border-b border-border">
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 border border-border px-4 py-2 mb-6">
            <Star size={12} strokeWidth={1.25} className="fill-midnight text-midnight" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Rated 4.8/5 by 15,000+ Students</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-display font-bold text-midnight mb-6 leading-tight">
            Master Your<br />
            Financial Future
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Join our comprehensive courses designed by industry experts to build lasting wealth.
          </p>
          <div className="flex flex-col sm:flex-row gap-0 justify-center max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input placeholder="Search courses..." className="input-solid rounded-none pl-12 py-6 text-base" />
            </div>
            <Button className="bg-midnight hover:bg-midnight/90 px-8 py-6 text-base rounded-none">
              Explore Courses
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
            <div><p className="text-3xl font-display font-bold text-midnight">50+</p><p className="text-sm text-muted-foreground">Courses</p></div>
            <div><p className="text-3xl font-display font-bold text-midnight">15K+</p><p className="text-sm text-muted-foreground">Students</p></div>
            <div><p className="text-3xl font-display font-bold text-midnight">100+</p><p className="text-sm text-muted-foreground">Hours</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CategoryFilter({ activeCategory, onCategoryChange }: { activeCategory: string, onCategoryChange: (id: string) => void }) {
  return (
    <div className="flex flex-wrap justify-center gap-px bg-border mb-12">
      {categories.map((category) => {
        const Icon = category.icon
        const isActive = activeCategory === category.id
        return (
          <button key={category.id} onClick={() => onCategoryChange(category.id)}
            className={`flex items-center gap-2 px-5 py-3 font-medium transition ${
              isActive 
                ? 'bg-midnight text-white' 
                : 'bg-pure text-muted-foreground hover:bg-ghost'
            }`}>
            <Icon size={16} strokeWidth={1.25} />{category.name}
          </button>
        )
      })}
    </div>
  )
}

function CourseCard({ course }: { course: typeof courses[0] }) {
  const Icon = getCategoryIcon(course.category)
  return (
    <Card className="bg-pure border border-border group hover:border-midnight transition-all">
      <div className="h-40 bg-ghost border-b border-border relative overflow-hidden">
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <Badge className="bg-pure text-midnight border border-border font-mono text-xs">{course.category}</Badge>
          {course.popular && <Badge className="bg-emerald-500 text-white border-0 font-mono text-xs">POPULAR</Badge>}
        </div>
        <div className="absolute bottom-4 right-4">
          <div className="w-12 h-12 border border-midnight bg-pure flex items-center justify-center">
            <Play size={18} strokeWidth={1.25} />
          </div>
        </div>
      </div>
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="outline" className="font-mono text-xs rounded-none">{course.level}</Badge>
          <Badge variant="outline" className="font-mono text-xs rounded-none"><Clock size={12} />{course.duration}</Badge>
        </div>
        <h3 className="text-lg font-display font-bold text-midnight mb-2 group-hover:text-emerald-600 transition-colors">{course.title}</h3>
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{course.description}</p>
        <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border">
          <div className="flex items-center gap-1"><Users size={14} strokeWidth={1.25} />{course.students.toLocaleString()}</div>
          <div className="flex items-center gap-1"><Star size={14} strokeWidth={1.25} className="fill-midnight text-midnight" />{course.rating}</div>
        </div>
      </CardContent>
      <CardFooter className="px-6 pb-6 pt-0 flex items-center justify-between">
        <div><span className="text-2xl font-display font-bold text-midnight">₹{course.price}</span><span className="text-sm text-muted-foreground line-through ml-2">₹{course.originalPrice}</span></div>
        <Button className="bg-midnight hover:bg-midnight/90 rounded-none px-6">Enroll<ChevronRight size={16} className="ml-1" /></Button>
      </CardFooter>
    </Card>
  )
}

function FeaturedCourses() {
  const [activeCategory, setActiveCategory] = useState('all')
  const filteredCourses = activeCategory === 'all' ? courses : courses.filter(c => c.category === activeCategory)
  return (
    <section className="py-20 px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <span className="inline-block text-xs font-mono text-muted-foreground tracking-label mb-4">LEARNING</span>
        <h2 className="text-4xl font-display font-bold text-midnight mb-4">Explore Our Courses</h2>
        <p className="text-muted-foreground max-w-xl mx-auto">Choose from our wide range of courses for every skill level.</p>
      </div>
      <CategoryFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
        {filteredCourses.map((course) => <CourseCard key={course.id} course={course} />)}
      </div>
    </section>
  )
}

function WhyChooseUs() {
  const benefits = [
    { icon: Award, title: 'Expert Instructors', description: 'Learn from SEBI-registered advisors with 15+ years experience.' },
    { icon: Video, title: 'HD Video Content', description: 'Crystal clear video lessons with practical examples.' },
    { icon: Clock, title: 'Lifetime Access', description: 'Access courses anytime with lifetime updates.' },
    { icon: Users, title: 'Community Support', description: 'Join our exclusive learner community.' },
    { icon: FileText, title: 'Certificates', description: 'Earn recognized certificates on completion.' },
    { icon: TrendingUp, title: 'Practical Skills', description: 'Learn actionable strategies to apply immediately.' }
  ]
  return (
    <section className="py-20 px-8 bg-ghost border-y border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-mono text-muted-foreground tracking-label mb-4">WHY ASF</span>
          <h2 className="text-4xl font-display font-bold text-midnight mb-4">Why Choose Us?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Best financial education with practical content.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {benefits.map((benefit, idx) => {
            const Icon = benefit.icon
            return (
              <div key={idx} className="bg-pure p-8 hover:bg-ghost transition-colors">
                <div className="w-14 h-14 border border-midnight flex items-center justify-center mb-4"><Icon className="text-midnight" size={24} strokeWidth={1.25} /></div>
                <h3 className="text-xl font-display font-bold text-midnight mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const testimonials = [
    { name: 'Rajesh Kumar', role: 'Business Owner', content: 'Changed how I approach finances. 15% returns!', rating: 5 },
    { name: 'Priya Sharma', role: 'Software Engineer', content: 'Saved ₹50,000 in taxes with learned strategies.', rating: 5 },
    { name: 'Amit Patel', role: 'Doctor', content: 'Created solid retirement plan. Highly recommended!', rating: 5 }
  ]
  return (
    <section className="py-20 px-8 bg-pure">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-mono text-muted-foreground tracking-label mb-4">TESTIMONIALS</span>
          <h2 className="text-4xl font-display font-bold text-midnight mb-4">What Students Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-pure p-8">
              <div className="flex gap-1 mb-4">{[...Array(t.rating)].map((_, i) => <Star key={i} className="fill-midnight text-midnight" size={16} strokeWidth={1.25} />)}</div>
              <p className="text-muted-foreground mb-6 italic">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-midnight flex items-center justify-center font-bold text-white">{t.name.split(' ').map(n => n[0]).join('')}</div>
                <div><p className="font-semibold text-midnight">{t.name}</p><p className="text-sm text-muted-foreground">{t.role}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-20 px-8">
      <div className="max-w-5xl mx-auto bg-pure border border-border p-12 text-center">
        <h2 className="text-4xl font-display font-bold text-midnight mb-4">Ready to Start?</h2>
        <p className="text-lg text-muted-foreground mb-8">Get 20% off your first course!</p>
        <div className="flex flex-col sm:flex-row gap-0 justify-center">
          <Button className="bg-midnight hover:bg-midnight/90 px-8 py-6 text-base rounded-none">Browse Courses</Button>
          <Button variant="outline" className="btn-solid-secondary px-8 py-6 text-base rounded-none">Free Consultation</Button>
        </div>
      </div>
    </section>
  )
}

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-pure">
      <HeroSection />
      <FeaturedCourses />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </div>
  )
}
