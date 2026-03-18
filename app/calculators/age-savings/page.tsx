'use client'

import { CalculatorTemplate } from '@/components/calculator-template'
import { calculateAgeSavings, calculatorTypes } from '@/lib/calculator-engine'
import { formatCurrency } from '@/lib/format-currency'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const config = calculatorTypes['age-savings']

export default function AgeSavingsCalculator() {
  const handleCalculate = (values: Record<string, number>) => {
    return calculateAgeSavings(
      values.currentAge,
      values.retirementAge,
      values.currentSavings,
      values.monthlyContribution,
      values.expectedReturn
    )
  }

  const generateChartData = (result: any) => {
    if (!result) return []

    const currentAge = result.breakdown?.currentAge || 0
    const retirementAge = result.breakdown?.retirementAge || 60
    const monthlyContribution = result.breakdown?.monthlyContribution || 0
    const yearsToRetirement = result.breakdown?.yearsToRetirement || 1
    const totalValue = result.totalValue
    const invested = result.invested

    const data = []
    let runningInvested = result.invested - (yearsToRetirement * 12 * monthlyContribution)
    let runningValue = result.invested - (yearsToRetirement * 12 * monthlyContribution)

    for (let year = 0; year <= yearsToRetirement; year++) {
      const progress = year / yearsToRetirement
      runningInvested = (result.invested - (yearsToRetirement * 12 * monthlyContribution)) + (yearsToRetirement * 12 * monthlyContribution * progress)
      runningValue = invested - (totalValue - invested) * (1 - progress)
      
      data.push({
        age: currentAge + year,
        invested: Math.round(runningInvested),
        futureValue: Math.round(invested * (progress) + totalValue * progress),
      })
    }

    return data
  }

  const renderOutput = (result: any) => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Current Age</p>
            <p className="font-mono text-2xl text-white font-bold">{result.breakdown?.currentAge} years</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Retirement Age</p>
            <p className="font-mono text-2xl text-emerald-500 font-bold">{result.breakdown?.retirementAge} years</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Total Invested</p>
            <p className="font-mono text-2xl text-white font-bold">{formatCurrency(result.invested)}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Returns Earned</p>
            <p className="font-mono text-2xl text-emerald-500 font-bold">+{formatCurrency(result.returns)}</p>
          </div>
        </div>
        
        <div className="bg-emerald-500/10 p-4 border border-emerald-500/30">
          <p className="font-mono text-[10px] text-emerald-500 uppercase tracking-widest mb-2">Retirement Corpus</p>
          <p className="font-mono text-3xl text-emerald-500 font-bold">{formatCurrency(result.totalValue)}</p>
        </div>

        <div className="bg-slate-800/30 p-4">
          <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Monthly Contribution</p>
          <p className="font-mono text-xl text-white font-bold">{formatCurrency(result.breakdown?.monthlyContribution || 0)}</p>
        </div>
      </div>
    )
  }

  const renderChart = (result: any) => {
    const data = generateChartData(result)

    return (
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorAgeValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorAgeInvested" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#64748B" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#64748B" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
          <XAxis dataKey="age" stroke="#64748B" fontSize={12} fontFamily="Geist Mono" label={{ value: 'Age', position: 'insideBottom', fill: '#64748B' }} />
          <YAxis stroke="#64748B" fontSize={12} fontFamily="Geist Mono" tickFormatter={(value) => `₹${(value/100000).toFixed(0)}L`} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: 0, fontFamily: 'Geist Mono' }}
            formatter={(value: any) => formatCurrency(value)}
          />
          <Legend />
          <Area type="monotone" dataKey="invested" stroke="#64748B" fill="url(#colorAgeInvested)" name="Amount Invested" strokeWidth={2} />
          <Area type="monotone" dataKey="futureValue" stroke="#10B981" fill="url(#colorAgeValue)" name="Total Value" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    )
  }

  return (
    <div>
      <div className="bg-midnight border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link href="/calculators" className="inline-flex items-center gap-2 text-slate-400 hover:text-emerald-500 font-mono text-sm transition-colors">
            <ArrowLeft size={18} />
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
