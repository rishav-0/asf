'use client'

import { CalculatorTemplate } from '@/components/calculator-template'
import { calculateLumpsum, calculatorTypes } from '@/lib/calculator-engine'
import { formatCurrency } from '@/lib/format-currency'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const config = calculatorTypes.lumpsum

export default function LumsumCalculator() {
  const handleCalculate = (values: Record<string, number>) => {
    return calculateLumpsum(values.principal, values.annualRate, values.years)
  }

  const generateChartData = (result: any) => {
    if (!result) return []

    const annualRate = (result.breakdown.annualRate.replace('%', '') as any) / 100
    const years = parseInt(result.breakdown.duration)
    const principal = result.breakdown.principal

    const data = []
    for (let year = 0; year <= years; year++) {
      const futureValue = principal * Math.pow(1 + annualRate, year)
      data.push({
        year,
        invested: principal,
        futureValue: Math.round(futureValue),
        gains: Math.round(futureValue - principal),
      })
    }

    return data
  }

  const renderOutput = (result: any) => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-muted-foreground text-sm mb-1">Initial Investment</p>
            <p className="text-3xl font-bold font-mono text-midnight">{formatCurrency(result.invested)}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm mb-1">Total Gains</p>
            <p className="text-3xl font-bold text-emerald-500 font-mono">+{formatCurrency(result.returns)}</p>
          </div>
        </div>
        <div className="bg-ghost border border-border p-4">
          <p className="text-muted-foreground text-sm mb-1">Final Value</p>
          <p className="text-4xl font-bold font-mono text-midnight">{formatCurrency(result.totalValue)}</p>
        </div>
        <p className="text-muted-foreground text-sm">
          Returns: <span className="text-emerald-500 font-bold font-mono">+{((result.returns / result.invested) * 100).toFixed(1)}%</span> on invested amount
        </p>
      </div>
    )
  }

  const renderChart = (result: any) => {
    const data = generateChartData(result)

    return (
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorFV" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis dataKey="year" stroke="#6B7280" />
          <YAxis stroke="#6B7280" />
          <Tooltip
            contentStyle={{ backgroundColor: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: '8px' }}
            formatter={(value: any) => formatCurrency(value)}
          />
          <Legend />
          <Area type="monotone" dataKey="futureValue" stroke="#4F46E5" fill="url(#colorFV)" name="Future Value" />
        </AreaChart>
      </ResponsiveContainer>
    )
  }

  return (
    <div>
      {/* Back Button */}
      <div className="bg-pure border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/calculators" className="inline-flex items-center gap-2 text-midnight hover:text-emerald-600 font-medium text-sm">
            <ArrowLeft size={18} strokeWidth={1.25} />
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
