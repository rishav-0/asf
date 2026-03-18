'use client'

import { CalculatorTemplate } from '@/components/calculator-template'
import { calculateRetirement, calculatorTypes } from '@/lib/calculator-engine'
import { formatCurrency } from '@/lib/format-currency'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const config = calculatorTypes.retirement

export default function RetirementCalculator() {
  const handleCalculate = (values: Record<string, number>) => {
    return calculateRetirement(
      values.currentAge,
      values.retirementAge,
      values.monthlyExpense,
      values.inflationRate,
      values.investmentReturn
    )
  }

  const renderOutput = (result: any) => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Years to Retirement</p>
            <p className="font-mono text-2xl text-white font-bold">{result.yearsToRetirement} Y</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Monthly Expense Now</p>
            <p className="font-mono text-2xl text-white font-bold">{formatCurrency(result.monthlyExpenseNow)}</p>
          </div>
        </div>

        <div className="bg-emerald-500/10 p-4 border border-emerald-500/30">
          <p className="font-mono text-[10px] text-emerald-500 uppercase tracking-widest mb-2">Retirement Corpus Needed</p>
          <p className="font-mono text-3xl text-emerald-500 font-bold">{formatCurrency(result.corpusNeeded)}</p>
        </div>

        <div className="bg-slate-800/30 p-4">
          <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Monthly Expense at Retirement</p>
          <p className="font-mono text-xl text-emerald-500 font-bold">{formatCurrency(result.monthlyExpenseAtRetirement)}</p>
        </div>
      </div>
    )
  }

  const renderChart = (result: any) => {
    const data = [
      { name: 'Now', expense: result.monthlyExpenseNow, fill: '#64748B' },
      { name: 'At Retirement', expense: result.monthlyExpenseAtRetirement, fill: '#10B981' },
    ]

    return (
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
          <XAxis dataKey="name" stroke="#64748B" fontSize={12} fontFamily="Geist Mono" />
          <YAxis stroke="#64748B" fontSize={12} fontFamily="Geist Mono" tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: 0, fontFamily: 'Geist Mono' }}
            formatter={(value: any) => formatCurrency(value)}
          />
          <Bar dataKey="expense" name="Monthly Expense" radius={0}>
            {data.map((entry, index) => (
              <rect key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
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
