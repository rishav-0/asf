'use client'

import { CalculatorTemplate } from '@/components/calculator-template'
import { calculateGST, calculatorTypes } from '@/lib/calculator-engine'
import { formatCurrency } from '@/lib/format-currency'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const config = calculatorTypes.gst
const COLORS = ['#10B981', '#64748B']

export default function GSTCalculator() {
  const handleCalculate = (values: Record<string, number>) => {
    return calculateGST(values.amount, values.gstRate)
  }

  const renderOutput = (result: any) => {
    const pieData = [
      { name: 'Base Amount', value: result.baseAmount },
      { name: 'GST', value: result.gstAmount },
    ]

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">Base Amount</p>
            <p className="font-mono text-2xl text-white font-bold">{formatCurrency(result.baseAmount)}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-2">GST ({result.gstRate})</p>
            <p className="font-mono text-2xl text-emerald-500 font-bold">{formatCurrency(result.gstAmount)}</p>
          </div>
        </div>
        
        <div className="bg-emerald-500/10 p-4 border border-emerald-500/30">
          <p className="font-mono text-[10px] text-emerald-500 uppercase tracking-widest mb-2">Total Amount (Inclusive)</p>
          <p className="font-mono text-3xl text-emerald-500 font-bold">{formatCurrency(result.totalAmount)}</p>
        </div>

        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={2}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #1E293B', borderRadius: 0, fontFamily: 'Geist Mono' }}
                formatter={(value: any) => formatCurrency(value)}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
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
      />
    </div>
  )
}
