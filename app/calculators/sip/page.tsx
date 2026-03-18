'use client'

import { CalculatorTemplate } from '@/components/calculator-template'
import { calculateSIP, calculatorTypes } from '@/lib/calculator-engine'
import { formatCurrency } from '@/lib/format-currency'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const config = calculatorTypes.sip

export default function SIPCalculator() {
  const handleCalculate = (values: Record<string, number>) => {
    return calculateSIP(values.monthlyAmount, values.annualRate, values.years)
  }

  const generateChartData = (result: any) => {
    if (!result) return []

    const monthlyRate = (result.breakdown.annualRate.replace('%', '') as any) / 100 / 12
    const months = result.breakdown.months
    const monthlyAmount = result.breakdown.monthlyAmount

    const data = []
    let invested = 0
    let futureValue = 0

    for (let month = 0; month <= months; month += Math.ceil(months / 12)) {
      invested = monthlyAmount * month
      futureValue = monthlyAmount * (((Math.pow(1 + monthlyRate, month) - 1) / monthlyRate) * (1 + monthlyRate))
      data.push({
        month,
        invested: Math.round(invested),
        futureValue: Math.round(futureValue),
        gains: Math.round(futureValue - invested),
      })
    }

    data.push({
      month: months,
      invested: result.invested,
      futureValue: result.totalValue,
      gains: result.returns,
    })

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
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Total Returns</p>
            <p className="font-mono text-2xl text-emerald-500 font-bold">+{formatCurrency(result.returns)}</p>
          </div>
        </div>
        
        <div className="bg-emerald-500/10 p-4 border border-emerald-500/30">
          <p className="font-mono text-[10px] text-emerald-500 uppercase tracking-widest mb-2">Total Value at Maturity</p>
          <p className="font-mono text-3xl text-emerald-500 font-bold">{formatCurrency(result.totalValue)}</p>
        </div>

        <div className="bg-slate-800/30 p-4">
          <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Return Rate</p>
          <p className="font-mono text-xl text-white font-bold">+{((result.returns / result.invested) * 100).toFixed(1)}%</p>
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
            <linearGradient id="colorFutureValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#64748B" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#64748B" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
          <XAxis dataKey="month" stroke="#64748B" fontSize={12} fontFamily="Geist Mono" tickFormatter={(v) => `${(v/12).toFixed(0)}Y`} />
          <YAxis stroke="#64748B" fontSize={12} fontFamily="Geist Mono" tickFormatter={(value) => `₹${(value/100000).toFixed(1)}L`} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: 0, fontFamily: 'Geist Mono' }}
            formatter={(value: any) => formatCurrency(value)}
          />
          <Legend />
          <Area type="monotone" dataKey="invested" stroke="#64748B" fill="url(#colorInvested)" name="Amount Invested" strokeWidth={2} />
          <Area type="monotone" dataKey="futureValue" stroke="#10B981" fill="url(#colorFutureValue)" name="Future Value" strokeWidth={2} />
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
