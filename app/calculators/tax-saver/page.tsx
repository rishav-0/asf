'use client'

import { CalculatorTemplate } from '@/components/calculator-template'
import { calculateTaxSaver, calculatorTypes } from '@/lib/calculator-engine'
import { formatCurrency } from '@/lib/format-currency'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const config = calculatorTypes['tax-saver']

export default function TaxSaverCalculator() {
  const handleCalculate = (values: Record<string, number>) => {
    return calculateTaxSaver(values.investment, values.annualRate, values.years)
  }

  const generateChartData = (result: any) => {
    if (!result) return []

    const annualInvestment = result.breakdown?.annualInvestment || 0
    const rate = (result.breakdown?.annualRate?.replace('%', '') || 0) / 100
    const years = parseInt(result.breakdown?.years || '1')

    const data = []
    let totalInvested = 0
    let totalValue = 0

    for (let year = 0; year <= years; year++) {
      if (year > 0) {
        totalInvested += annualInvestment
        totalValue = totalInvested * Math.pow(1 + rate, year)
      }
      data.push({
        year,
        invested: totalInvested,
        futureValue: Math.round(totalValue),
      })
    }

    return data
  }

  const renderOutput = (result: any) => {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Total Invested</p>
            <p className="font-mono text-2xl text-white font-bold">{formatCurrency(result.invested)}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Tax Saved (80C)</p>
            <p className="font-mono text-2xl text-emerald-500 font-bold">{formatCurrency(Math.min(result.breakdown?.annualInvestment || 0, 150000) * 0.3)}</p>
          </div>
        </div>
        
        <div className="bg-emerald-500/10 p-4 border border-emerald-500/30">
          <p className="font-mono text-[10px] text-emerald-500 uppercase tracking-widest mb-2">Maturity Value</p>
          <p className="font-mono text-3xl text-emerald-500 font-bold">{formatCurrency(result.totalValue)}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-800/30 p-4">
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Total Returns</p>
            <p className="font-mono text-xl text-white font-bold">+{formatCurrency(result.returns)}</p>
          </div>
          <div className="bg-slate-800/30 p-4">
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Return Rate</p>
            <p className="font-mono text-xl text-emerald-500 font-bold">{result.breakdown?.annualRate}</p>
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
            <linearGradient id="colorTaxValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorTaxInvested" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#64748B" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#64748B" stopOpacity={0} />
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
          <Area type="monotone" dataKey="invested" stroke="#64748B" fill="url(#colorTaxInvested)" name="Amount Invested" strokeWidth={2} />
          <Area type="monotone" dataKey="futureValue" stroke="#10B981" fill="url(#colorTaxValue)" name="Future Value" strokeWidth={2} />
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
