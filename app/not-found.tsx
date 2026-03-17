import { Button } from '@/components/ui/button'
import { ArrowRight, Home, BookOpen } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-hero-gradient px-4 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-[-100px] w-[400px] h-[400px] bg-indigo-200/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-50px] right-[-100px] w-[300px] h-[300px] bg-violet-200/20 rounded-full blur-[100px]" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 text-center max-w-lg">
        <div className="mb-6">
          <span className="text-8xl md:text-9xl font-extrabold text-gradient opacity-90">404</span>
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Page Not Found</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            asChild
            className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white rounded-xl shadow-md shadow-indigo-200/50 btn-glow px-6 py-5 font-semibold"
          >
            <a href="/">
              <Home size={16} className="mr-2" />
              Go to Home
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50 rounded-xl px-6 py-5 font-semibold"
          >
            <a href="/blog">
              <BookOpen size={16} className="mr-2" />
              View Blog
            </a>
          </Button>
        </div>

        <div className="mt-12 glass-card rounded-2xl p-6 text-left">
          <h3 className="font-bold text-gray-900 mb-3 text-sm">Popular Pages</h3>
          <ul className="space-y-2">
            {[
              { label: 'SIP Calculator', href: '/calculators/sip' },
              { label: 'Income Tax Planner', href: '/calculators/income-tax' },
              { label: 'Resources & Guides', href: '/resources' },
            ].map((link, i) => (
              <li key={i}>
                <a href={link.href} className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center gap-1 group transition-colors">
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
