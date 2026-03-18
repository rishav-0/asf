'use client'

import { CalculatorTemplate } from '@/components/calculator-template'
import { calculateReturn, calculatorTypes } from '@/lib/calculator-engine'
import { formatCurrency } from '@/lib/format-currency'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const config = calculatorTypes['return']

export default function ReturnCalculator() {
  const handleCalculate = (values: Record<string, number>) => {
    return calculateReturn(values.principal, values.currentValue, values.years)
  }

  const generateChartData = (result: any) => {
    if (!result) return []

    const principal = result.invested
    const currentValue = result.totalValue
    const years = parseInt(result.breakdown?.years || '1')

    const data = []
    for (let year = 0; year <= years; year++) {
      const progress = year / years
      const value = principal + (currentValue - principal) * progress
      data.push({
        year,
        invested: principal,
        currentValue: Math.round(value),
      })
    }

    return data
  }

  const renderOutput = (result: any) => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Initial Investment</p>
            <p className="font-mono text-2xl text-white font-bold">{formatCurrency(result.invested)}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Current Value</p>
            <p className="font-mono text-2xl text-emerald-500 font-bold">{formatCurrency(result.totalValue)}</p>
          </div>
        </div>
        
        <div className="bg-slate-800/50 p-4 border border-slate-700">
          <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Total Returns</p>
          <p className="font-mono text-3xl text-emerald-500 font-bold">+{formatCurrency(result.returns)}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/30 p-4">
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Total Return %</p>
            <p className="font-mono text-xl text-white font-bold">{result.breakdown?.totalReturn}</p>
          </div>
          <div className="bg-slate-800/30 p-4">
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Annualized</p>
            <p className="font-mono text-xl text-emerald-500 font-bold">{result.breakdown?.annualizedReturn}</p>
          </div>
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
            <linearGradient id="colorCurrentValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
          <XAxis dataKey="year" stroke="#64748B" fontSize={12} fontFamily="Geist Mono" />
          <YAxis stroke="#64748B" fontSize={12} fontFamily="Geist Mono" tickFormatter={(value) => `₹${(value/100000).toFixed(1)}L`} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: 0, fontFamily: 'Geist Mono' }}
            formatter={(value: any) => formatCurrency(value)}
          />
          <Legend />
          <Area type="monotone" dataKey="currentValue" stroke="#10B981" fill="url(#colorCurrentValue)" name="Portfolio Value" strokeWidth={2} />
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
