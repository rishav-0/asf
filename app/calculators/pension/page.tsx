'use client'

import { CalculatorTemplate } from '@/components/calculator-template'
import { calculatePension, calculatorTypes } from '@/lib/calculator-engine'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const config = calculatorTypes.pension

export default function PensionCalculator() {
  const handleCalculate = (values: Record<string, number>) => {
    return calculatePension(values.corpus, values.expectedReturn)
  }

  const renderOutput = (result: any) => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-white/80 text-sm mb-1">Monthly Pension</p>
            <p className="text-3xl font-bold">₹{result.monthlyPension.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <p className="text-white/80 text-sm mb-1">Annual Pension</p>
            <p className="text-2xl font-bold">₹{result.annualPension.toLocaleString('en-IN')}</p>
          </div>
        </div>
        <div className="bg-white/10 rounded-lg p-4">
          <p className="text-white/80 text-sm mb-1">Corpus Utilized</p>
          <p className="text-4xl font-bold">₹{result.corpusUtilization.toLocaleString('en-IN')}</p>
        </div>
        <p className="text-white/70 text-sm">
          Pension Duration: <span className="text-green-300 font-bold">25 years (300 months)</span>
        </p>
      </div>
    )
  }

  const renderChart = (result: any) => {
    const data = [
      { name: 'Monthly', value: result.monthlyPension },
      { name: 'Annual', value: result.annualPension },
    ]

    return (
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="name" stroke="#6B7280" />
          <YAxis stroke="#6B7280" />
          <Tooltip formatter={(value: any) => `₹${value.toLocaleString('en-IN')}`} />
          <Bar dataKey="value" fill="#4F46E5" name="Pension Amount" />
        </BarChart>
      </ResponsiveContainer>
    )
  }

  return (
    <div>
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/calculators" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold">
            <ArrowLeft size={20} />
            Back to Calculators
          </Link>
        </div>
      </div>

      <CalculatorTemplate
        title={config.name}
        description={config.description}
        category={config.category}
        inputs={config.inputs}
        onCalculate={handleCalculate}
        renderOutput={renderOutput}
        renderChart={renderChart}
      />
    </div>
  )
}
