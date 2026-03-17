'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { calculatorTypes } from '@/lib/calculator-engine'
import { ArrowRight, TrendingUp, PieChart, Wallet } from 'lucide-react'
import Link from 'next/link'

const categoryIcons = {
  Investment: <TrendingUp className="w-8 h-8" />,
  Tax: <PieChart className="w-8 h-8" />,
  Retirement: <Wallet className="w-8 h-8" />,
}

export default function CalculatorsHub() {
  const calculators = Object.entries(calculatorTypes).map(([key, config]) => ({
    slug: key,
    ...config,
  }))

  const groupedCalculators = calculators.reduce(
    (acc, calc) => {
      const category = calc.category as keyof typeof categoryIcons
      if (!acc[category]) acc[category] = []
      acc[category].push(calc)
      return acc
    },
    {} as Record<string, typeof calculators>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full mb-4">
            <TrendingUp size={16} />
            <span className="text-sm font-semibold uppercase">Financial Tools</span>
          </div>
          <h1 className="text-5xl font-bold text-blue-900 mb-4">Financial Calculators</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful, easy-to-use tools to help you make informed financial decisions. Calculate investments, tax planning, and retirement needs.
          </p>
        </div>

        {/* Calculator Categories */}
        <div className="space-y-12">
          {Object.entries(groupedCalculators).map(([category, calcs]) => (
            <div key={category}>
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-lg flex items-center justify-center">
                  {categoryIcons[category as keyof typeof categoryIcons]}
                </div>
                <h2 className="text-2xl font-bold text-blue-900">{category}</h2>
              </div>

              {/* Category Cards Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {calcs.map((calc) => (
                  <Link key={calc.slug} href={`/calculators/${calc.slug}`}>
                    <Card className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer h-full group">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-blue-900 mb-2">{calc.name}</h3>
                          <p className="text-sm text-gray-600">{calc.description}</p>
                        </div>
                        <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                          <ArrowRight size={20} />
                        </div>
                      </div>

                      {/* Quick Stats */}
                      <div className="mt-6 pt-4 border-t border-gray-100">
                        <p className="text-xs text-gray-500 uppercase font-semibold mb-2">Input Fields</p>
                        <div className="flex flex-wrap gap-2">
                          {calc.inputs.slice(0, 3).map((input, idx) => (
                            <span key={idx} className="inline-flex items-center px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-full">
                              {input.label.split(' ')[0]}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Need Help Choosing a Calculator?</h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Our financial experts are here to help you understand which calculator is right for your needs. Contact us for personalized guidance.
          </p>
          <Button className="bg-white text-indigo-600 hover:bg-gray-50 font-semibold">
            Get Expert Consultation
          </Button>
        </div>

        {/* Features Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Real-Time Calculations',
              description: 'See results instantly as you adjust inputs with our responsive calculators',
            },
            {
              title: 'Download Reports',
              description: 'Export your calculations as JSON for record-keeping and further analysis',
            },
            {
              title: 'Expert Formulas',
              description: 'Built with accurate financial formulas used by professional advisors',
            },
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-md text-center">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp size={24} />
              </div>
              <h4 className="text-lg font-bold text-blue-900 mb-2">{feature.title}</h4>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
