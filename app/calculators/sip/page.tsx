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
            <p className="text-muted-foreground text-sm mb-1">Total Invested</p>
            <p className="text-3xl font-bold font-mono text-midnight">{formatCurrency(result.invested)}</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm mb-1">Total Gains</p>
            <p className="text-3xl font-bold text-emerald-500 font-mono">+{formatCurrency(result.returns)}</p>
          </div>
        </div>
        <div className="bg-ghost border border-border p-4">
          <p className="text-muted-foreground text-sm mb-1">Total Value at Maturity</p>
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
            <linearGradient id="colorFutureValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0F172A" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#0F172A" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis dataKey="month" stroke="#64748B" fontSize={12} fontFamily="Geist Mono" />
          <YAxis stroke="#64748B" fontSize={12} fontFamily="Geist Mono" />
          <Tooltip
            contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 0 }}
            formatter={(value: any) => formatCurrency(value)}
          />
          <Legend />
          <Area type="monotone" dataKey="invested" stroke="#0F172A" fill="url(#colorInvested)" name="Amount Invested" strokeWidth={2} />
          <Area type="monotone" dataKey="futureValue" stroke="#10B981" fill="url(#colorFutureValue)" name="Future Value" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    )
  }

  return (
    <div>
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
